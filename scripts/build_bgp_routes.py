#!/usr/bin/env python3
"""Build the data files behind the BGP Route Viewer page.

    python3 scripts/build_bgp_routes.py              # download, build, check, install
    python3 scripts/build_bgp_routes.py --offline    # reuse the files in downloads/

Source: routing tables (MRT TABLE_DUMP_V2) from two University of Oregon Route Views
collectors, one for IPv4 and one for IPv6. https://www.routeviews.org, CC BY 4.0: the
page has to credit it. A whole table is far too big for a static site, so this keeps
the view of five large networks per collector.

Output, under files/data/bgp-routes (read by files/assets/js/tools/bgp-routes.js):
    ipv4/<first octet>.json, ipv6/<first hextet>.json
        updated      time of the routing table
        peers        [AS number, address] of the networks the routes were seen from
        paths        AS paths, each a string of AS numbers without the peer's own
        communities  community lists, each a string
        views        [path per peer ..., communities per peer ...], indexes into the two
                     lists above, -1 where the peer has no route
        routes       flat [offset, prefix length, index into views, ...]
    asn/<from>-<to>.json
        peers        {"4": ..., "6": ...} as above
        paths        as above
        asns         {origin AS: [[version, path per peer ..., [prefixes]], ...]}
Offsets are explained in build_bgp_data.py, which this script shares code with.
"""

import argparse
import bz2
import collections
import concurrent.futures
import datetime
import ipaddress
import json
import shutil
import struct
import sys
import tempfile
from pathlib import Path

from build_bgp_data import (ASN_BLOCK, ROOT, BuildError, Family, Table, fetch, log,
                            public_asn, write_json)

COLLECTORS = {4: "", 6: "route-views6/"}      # folder on archive.routeviews.org
# Networks to use, most wanted first. If one leaves, the next in line takes its place.
PREFERRED = {4: (7018, 2914, 3303, 6939, 37100, 2497, 3130, 57866),
             6: (7018, 2914, 2497, 37100, 57866, 3130, 22652, 49788)}
PEERS = 5
MIN_VIEWS = 2           # skip prefixes that only one of them sees
MINIMUM = {4: 800_000, 6: 150_000}
KNOWN = {"8.8.8.0/24": 15169, "1.1.1.0/24": 13335, "2606:4700:4700::/48": 13335}


def table_urls(version, now):
    """Tables appear every two hours. Newest first, going back a day."""
    start = now - datetime.timedelta(hours=1)
    start = start.replace(hour=start.hour // 2 * 2, minute=0)
    times = [start - datetime.timedelta(hours=2 * step) for step in range(13)]
    return [f"https://archive.routeviews.org/{COLLECTORS[version]}bgpdata/{at:%Y.%m}/RIBS/"
            f"rib.{at:%Y%m%d.%H%M}.bz2" for at in times]


# --------------------------------------------------------------------------
# MRT (RFC 6396)
# --------------------------------------------------------------------------

def records(path):
    with bz2.open(path, "rb") as handle:
        while header := handle.read(12):
            if len(header) < 12:
                raise BuildError(f"{path.name} is cut short")
            timestamp, kind, subtype, length = struct.unpack(">IHHI", header)
            body = handle.read(length)
            if len(body) < length:
                raise BuildError(f"{path.name} is cut short")
            if kind == 13:
                yield timestamp, subtype, body


def read_peers(body):
    at = 6 + int.from_bytes(body[4:6], "big")
    count = int.from_bytes(body[at:at + 2], "big")
    at += 2
    peers = []
    for _ in range(count):
        flags = body[at]
        at += 5
        size = 16 if flags & 1 else 4
        address = str(ipaddress.ip_address(body[at:at + size]))
        at += size
        size = 4 if flags & 2 else 2
        peers.append((int.from_bytes(body[at:at + size], "big"), address))
        at += size
    return peers


def read_attributes(data):
    """AS path (as a tuple) and communities (as text) from raw path attributes."""
    path, communities, at = (), "", 0
    while at < len(data):
        flags, kind = data[at], data[at + 1]
        if flags & 16:
            size, at = int.from_bytes(data[at + 2:at + 4], "big"), at + 4
        else:
            size, at = data[at + 2], at + 3
        value = data[at:at + size]
        at += size
        if kind == 2:
            position = 0
            while position < len(value):
                segment, count = value[position], value[position + 1]
                position += 2
                numbers = struct.unpack_from(f">{count}I", value, position)
                position += 4 * count
                path += numbers if segment == 2 else ("{" + ",".join(map(str, numbers)) + "}",)
        elif kind == 8:
            pairs = struct.unpack(f">{len(value) // 2}H", value)
            communities = " ".join(f"{a}:{b}" for a, b in zip(pairs[::2], pairs[1::2]))
    return path, communities


def choose_peers(path, version, peers):
    """First pick the preferred networks that send a full table, judged on a sample."""
    seen, sampled = collections.Counter(), 0
    for _, subtype, body in records(path):
        if subtype == 1:
            continue
        sampled += 1
        if sampled > 20_000:
            break
        seen.update(index for index, _ in entries(body))
    full = [i for i, _ in enumerate(peers) if seen[i] > 0.8 * max(seen.values(), default=0)]
    chosen = []
    for asn in PREFERRED[version]:
        found = [i for i in full if peers[i][0] == asn]
        if found and len(chosen) < PEERS:
            chosen.append(found[0])
    if len(chosen) < PEERS:
        raise BuildError(f"only {len(chosen)} of the preferred IPv{version} networks send a full table")
    return chosen


def entries(body):
    """(peer index, raw attributes) for every route in a RIB record."""
    at = 5 + (body[4] + 7) // 8
    count = int.from_bytes(body[at:at + 2], "big")
    at += 2
    for _ in range(count):
        size = int.from_bytes(body[at + 6:at + 8], "big")
        yield int.from_bytes(body[at:at + 2], "big"), body[at + 8:at + 8 + size]
        at += 8 + size


# --------------------------------------------------------------------------
# Build
# --------------------------------------------------------------------------

def build_family(version, path, out):
    """Write the prefix files. Returns what the ASN files need."""
    family = Family(version)
    unicast = 2 if version == 4 else 4
    peers = chosen = updated = None
    decoded = {}
    shards = collections.defaultdict(list)
    origins = collections.defaultdict(lambda: collections.defaultdict(list))
    total = 0
    for timestamp, subtype, body in records(path):
        if subtype == 1:
            peers = read_peers(body)
            chosen = choose_peers(path, version, peers)
            slot = {index: position for position, index in enumerate(chosen)}
            updated = datetime.datetime.fromtimestamp(timestamp, datetime.timezone.utc)
            continue
        length = body[4]
        if subtype != unicast or not family.shard_bits // 2 <= length <= family.unit_bits:
            continue
        view = [None] * PEERS
        for index, raw in entries(body):
            if index in slot:
                if raw not in decoded:
                    decoded[raw] = read_attributes(raw)
                view[slot[index]] = decoded[raw]
        heard = [route for route in view if route and route[0]]
        if len(heard) < MIN_VIEWS:
            continue
        size = (length + 7) // 8
        unit = int.from_bytes(body[5:5 + size].ljust(family.unit_bits // 8, b"\0"), "big")
        total += 1
        for shard, offset, _ in family.split(unit, unit + (1 << (family.unit_bits - length)) - 1):
            if family.usable(shard):
                shards[shard].append((offset, length, view))
        origin = collections.Counter(route[0][-1] for route in heard).most_common(1)[0][0]
        if isinstance(origin, int) and public_asn(origin):
            network = family.address(unit << (family.bits - family.unit_bits))
            key = tuple(short_path(route, peers[index][0]) for route, index in zip(view, chosen))
            origins[origin][key].append(f"{network}/{length}")

    stamp = updated.strftime("%Y-%m-%d %H:%M UTC")
    used = [list(peers[index]) for index in chosen]
    for shard, routes in shards.items():
        paths, communities, views, flat = Table(), Table(), Table(), []
        for offset, length, view in sorted(routes, key=lambda route: route[:2]):
            row = []
            for route, index in zip(view, chosen):
                short = short_path(route, peers[index][0])
                row.append(-1 if short is None else paths.add(short))
            for route in view:
                row.append(communities.add(route[1]) if route and route[1] else -1)
            flat += (offset, length, views.add(tuple(row)))
        write_json(out / f"ipv{version}" / f"{family.shard_name(shard)}.json", {
            "updated": stamp, "peers": used, "paths": paths.values(),
            "communities": communities.values(), "views": views.values(), "routes": flat})
    return total, stamp, used, {origin: dict(groups) for origin, groups in origins.items()}


def short_path(route, peer):
    """The path as text, without the peer's own AS number in front."""
    if not route or not route[0]:
        return None
    path = route[0]
    return " ".join(map(str, path[1:] if path[0] == peer else path))


def write_asns(out, results):
    blocks = collections.defaultdict(lambda: collections.defaultdict(list))
    for version, (_, _, _, origins) in results.items():
        for origin, groups in origins.items():
            for key, prefixes in groups.items():
                blocks[origin // ASN_BLOCK * ASN_BLOCK][origin].append((version, key, prefixes))
    stamp = results[4][1]
    peers = {str(version): result[2] for version, result in results.items()}
    for start, origins in blocks.items():
        paths = Table()
        asns = {str(origin): [[version, *(-1 if p is None else paths.add(p) for p in key), prefixes]
                              for version, key, prefixes in groups]
                for origin, groups in sorted(origins.items())}
        write_json(out / "asn" / f"{start}-{start + ASN_BLOCK - 1}.json",
                   {"updated": stamp, "peers": peers, "paths": paths.values(), "asns": asns})


def check(results, minimum):
    problems = [f"only {results[version][0]:,} IPv{version} prefixes, expected at least {least:,}"
                for version, least in minimum.items() if results[version][0] < least]
    for prefix, origin in KNOWN.items():
        groups = results[6 if ":" in prefix else 4][3].get(origin, {})
        if not any(prefix in prefixes for prefixes in groups.values()):
            problems.append(f"{prefix} is not announced by AS{origin}")
    if problems:
        raise BuildError("the new data failed its checks:\n  " + "\n  ".join(problems))


def build(downloads, data, offline=False, minimum=MINIMUM, now=None):
    now = now or datetime.datetime.now(datetime.timezone.utc)
    downloads.mkdir(parents=True, exist_ok=True)
    files = {version: downloads / f"routeviews-ipv{version}.bz2" for version in (4, 6)}
    for version, path in files.items():
        if not offline:
            fetch(table_urls(version, now), path)
        elif not path.exists():
            raise BuildError(f"{path} is missing")

    data.mkdir(parents=True, exist_ok=True)
    new = Path(tempfile.mkdtemp(prefix=".bgp-routes-", dir=data))
    try:
        log("reading routing tables")
        with concurrent.futures.ProcessPoolExecutor(2) as pool:
            jobs = {version: pool.submit(build_family, version, path, new)
                    for version, path in files.items()}
            results = {version: job.result() for version, job in jobs.items()}
        check(results, minimum)
        write_asns(new, results)
        size = sum(p.stat().st_size for p in new.rglob("*.json"))
        shutil.rmtree(data / "bgp-routes", ignore_errors=True)
        new.chmod(0o755)
        new.rename(data / "bgp-routes")
    finally:
        shutil.rmtree(new, ignore_errors=True)
    log(f"installed: {results[4][0]:,} IPv4 and {results[6][0]:,} IPv6 prefixes "
        f"from {results[4][1]}, {size / 1e6:.0f} MB")


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--downloads", type=Path, default=ROOT / "downloads",
                        help="where source files are kept (default: downloads/)")
    parser.add_argument("--data", type=Path, default=ROOT / "files" / "data",
                        help="where the site data goes (default: files/data)")
    parser.add_argument("--offline", action="store_true", help="use the files already in --downloads")
    args = parser.parse_args()
    try:
        build(args.downloads, args.data, args.offline)
    except BuildError as error:
        log(f"error: {error}")
        log("files/data was left as it was")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
