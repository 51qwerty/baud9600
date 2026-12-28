#!/usr/bin/env python3
"""Build the data files behind the BGP/IP WHOIS Lookup and What's My IP pages.

    python3 scripts/build_bgp_data.py              # download, build, check, install
    python3 scripts/build_bgp_data.py --offline    # reuse the files in downloads/

Sources (all public, no account or key):
    RIPE RIS riswhoisdump     which AS announces each prefix
    RIPE NCC asn.txt          AS names and countries
    RIR extended statistics   which registry delegated a block, when, and where
    RIR transfer logs         ownership transfers, from all five registries
    DB-IP City Lite, ASN Lite locations and AS organisation names (CC BY 4.0: every
                              page showing them must link to https://db-ip.com)
    bgp.tools asns.csv        optional AS type; only used when BGPTOOLS_USER_AGENT is
                              set, because bgp.tools asks for a contact address there

Output, under files/data (read by files/assets/js/tools/ip-data.js):
    ipv4/<first octet>.json, ipv6/<first hextet>.json
        updated  build date
        asns     {asn: [name, organisation, country]} for the ASNs in this file
        bgp      flat [offset, prefix length, asn, ...], sorted by offset then length
        geoStep  distance of each location block from the previous one (first: from 0)
        geoPlace index into places for each block, -1 for unknown
        places   [country, region, city, latitude, longitude]
        zones    {country: time zone}, only for countries with a single time zone
        whois    [offset, size, registry, country, date, status, index into holders]
        holders  organisation names
      Offsets count addresses (IPv4) or /64 networks (IPv6) from the start of the /8
      or /16 that the file covers, so they always fit a JavaScript number.
    asn/<from>-<to>.json                  {"asns": {asn: {...}}} in blocks of 10,000
    transfers/{ipv4,ipv6,asn}/<same name>.json
    ip-data-info.json                     build date and record counts

Nothing in files/data changes unless every check passes. Standard library only.
"""

import argparse
import collections
import csv
import datetime
import gzip
import io
import ipaddress
import json
import os
import re
import shutil
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
USER_AGENT = "bgp-data-build/1.0"
RIRS = ("afrinic", "apnic", "arin", "lacnic", "ripencc")
RIR_NAMES = {"ripencc": "RIPE NCC"}
ASN_BLOCK = 10000
MIN_PEERS = 10          # ignore routes that fewer RIS peers see (leaks, local routes)
MAX_HOLDER_NAMES = 3    # more names than this under one registry ID means a national registry

# Each source lists its mirrors in order of preference.
SOURCES = {
    "ris-ipv4.gz": ["https://www.ris.ripe.net/dumps/riswhoisdump.IPv4.gz"],
    "ris-ipv6.gz": ["https://www.ris.ripe.net/dumps/riswhoisdump.IPv6.gz"],
    "asn.txt": ["https://ftp.ripe.net/ripe/asnames/asn.txt"],
}
for _rir in RIRS:
    SOURCES[f"delegated-{_rir}.txt"] = [
        f"https://ftp.ripe.net/pub/stats/{_rir}/delegated-{_rir}-extended-latest",
        f"https://ftp.apnic.net/stats/{'ripe-ncc' if _rir == 'ripencc' else _rir}"
        f"/delegated-{_rir}-extended-latest",
    ]
# The site still works without these, so a failure is a warning.
OPTIONAL = {
    "transfers-arin.json": ["https://ftp.arin.net/pub/stats/arin/transfers/transfers_latest.json"],
    "transfers-apnic.json": ["https://ftp.apnic.net/stats/apnic/transfers/transfers_latest.json"],
    "transfers-ripencc.json": ["https://ftp.ripe.net/pub/stats/ripencc/transfers/transfers_latest.json"],
    "transfers-lacnic.json": ["https://ftp.apnic.net/stats/lacnic/transfers/transfers_latest.json"],
    "transfers-afrinic.json": ["https://ftp.apnic.net/stats/afrinic/transfers/transfers_latest.json"],
}

# Well-known answers that must be right before anything is installed.
KNOWN_IPS = {
    "8.8.8.8": 15169,
    "1.1.1.1": 13335,
    "193.0.6.139": 3333,
    "2001:4860:4860::8888": 15169,
    "2606:4700:4700::1111": 13335,
}
KNOWN_ASNS = {13335: "CLOUDFLARE", 15169: "GOOGLE", 3333: "RIPE"}
MINIMUM = {"bgp4": 800_000, "bgp6": 150_000, "geo4": 1_000_000, "geo6": 500_000,
           "whois4": 150_000, "whois6": 50_000, "asns": 90_000}


class BuildError(Exception):
    pass


def log(message):
    print(f"[{time.strftime('%H:%M:%S')}] {message}", flush=True)


# --------------------------------------------------------------------------
# Downloads
# --------------------------------------------------------------------------

def fetch(urls, target, user_agent=USER_AGENT, attempts=3):
    """Download the first URL that works to target."""
    errors = []
    for url in urls:
        for attempt in range(attempts):
            part = target.with_name(target.name + ".part")
            try:
                request = urllib.request.Request(url, headers={"User-Agent": user_agent})
                with urllib.request.urlopen(request, timeout=120) as response, open(part, "wb") as out:
                    shutil.copyfileobj(response, out, 1 << 20)
                    expected = response.headers.get("Content-Length")
                if expected and part.stat().st_size != int(expected):
                    raise OSError("download was cut short")
                if part.stat().st_size == 0:
                    raise OSError("empty file")
                part.replace(target)
                log(f"downloaded {url} ({target.stat().st_size / 1e6:.1f} MB)")
                return
            except (OSError, urllib.error.URLError) as error:
                part.unlink(missing_ok=True)
                errors.append(f"{url}: {error}")
                if isinstance(error, urllib.error.HTTPError) and error.code in (403, 404):
                    break
                if attempt + 1 < attempts:
                    time.sleep(5 * (attempt + 1))
    raise BuildError(f"could not download {target.name}: " + "; ".join(dict.fromkeys(errors)))


def dbip_file(kind, downloads, offline, today):
    """DB-IP Lite files are monthly. Use this month's, or last month's if it isn't out yet."""
    months = [today, today.replace(day=1) - datetime.timedelta(days=1)]
    names = [f"dbip-{kind}-lite-{month:%Y-%m}.csv.gz" for month in months]
    for name in names:
        if (downloads / name).exists():
            return downloads / name
        if not offline:
            try:
                fetch([f"https://download.db-ip.com/free/{name}"], downloads / name)
                return downloads / name
            except BuildError as error:
                log(f"warning: {error}")
    if offline:
        found = sorted(downloads.glob(f"dbip-{kind}-lite-*.csv.gz"))
        if found:
            return found[-1]
    raise BuildError(f"no DB-IP {kind} file for {names[0][-14:-7]} or the month before")


def get_sources(downloads, offline, today):
    downloads.mkdir(parents=True, exist_ok=True)
    files = {}
    for name, urls in {**SOURCES, **OPTIONAL}.items():
        path = downloads / name
        if not offline:
            try:
                fetch(urls, path)
            except BuildError as error:
                if name in SOURCES:
                    raise
                log(f"warning: {error}")
                continue
        if path.exists():
            files[name] = path
        elif name in SOURCES:
            raise BuildError(f"{path} is missing")
        else:
            log(f"warning: {path} is missing")
    files["city"] = dbip_file("city", downloads, offline, today)
    files["asn-lite"] = dbip_file("asn", downloads, offline, today)

    agent = os.environ.get("BGPTOOLS_USER_AGENT")
    path = downloads / "bgptools-asns.csv"
    if agent and not offline:
        try:
            fetch(["https://bgp.tools/asns.csv"], path, user_agent=agent)
        except BuildError as error:
            log(f"warning: {error}")
    if path.exists():
        files["bgptools"] = path
    return files


def open_text(path):
    with open(path, "rb") as handle:
        packed = handle.read(2) == b"\x1f\x8b"
    if packed:
        return io.TextIOWrapper(gzip.open(path, "rb"), encoding="utf-8", errors="replace", newline="")
    return open(path, encoding="utf-8", errors="replace", newline="")


# --------------------------------------------------------------------------
# Addresses. An address is (shard, offset): see the module docstring.
# --------------------------------------------------------------------------

class Family:
    def __init__(self, version):
        self.version = version
        self.bits = 32 if version == 4 else 128
        self.shard_bits = 8 if version == 4 else 16
        self.unit_bits = 32 if version == 4 else 64       # precision of an offset
        self.offset_bits = self.unit_bits - self.shard_bits
        self.shard_size = 1 << self.offset_bits
        self.address = ipaddress.IPv4Address if version == 4 else ipaddress.IPv6Address

    def unit(self, text):
        return int(self.address(text)) >> (self.bits - self.unit_bits)

    def shard_name(self, shard):
        return str(shard) if self.version == 4 else f"{shard:04x}"

    def usable(self, shard):
        if self.version == 4:
            return shard not in (0, 10, 127) and shard < 224
        return 0x2000 <= shard < 0x4000

    def split(self, first, last):
        """Cut an inclusive unit range at shard borders: (shard, offset, size)."""
        while first <= last:
            shard = first >> self.offset_bits
            end = min(last, ((shard + 1) << self.offset_bits) - 1)
            yield shard, first - (shard << self.offset_bits), end - first + 1
            first = end + 1


# --------------------------------------------------------------------------
# Parsers
# --------------------------------------------------------------------------

def public_asn(asn):
    return (0 < asn < 4_200_000_000 and asn != 23456 and not 64496 <= asn <= 131071)


def read_routes(path, family):
    """RIS dump: origin <tab> prefix <tab> number of peers. Returns {(unit, length): asn}."""
    best = {}
    for line in open_text(path):
        if line.startswith("%") or not line.strip():
            continue
        parts = line.split()
        if len(parts) < 3 or not parts[0].isdigit():      # AS sets such as {64512,64513}
            continue
        asn, prefix, peers = int(parts[0]), parts[1], int(parts[2])
        if peers < MIN_PEERS or not public_asn(asn):
            continue
        network, _, length = prefix.partition("/")
        length = int(length)
        if not family.shard_bits // 2 <= length <= family.unit_bits:
            continue
        key = (family.unit(network), length)
        # A prefix announced by several ASes goes to the one most peers see.
        if key not in best or (peers, -asn) > (best[key][1], -best[key][0]):
            best[key] = (asn, peers)
    return {key: value[0] for key, value in best.items()}


def read_as_names(path):
    """asn.txt: "3333 RIPE-NCC-AS Reseaux IP ..., NL" or "15169 GOOGLE - Google LLC, US"."""
    names = {}
    for line in open_text(path):
        match = re.match(r"(\d+)\s+(.*?)(?:,\s*([A-Z]{2}))?\s*$", line)
        if not match or not public_asn(int(match[1])) or match[3] == "ZZ" or match[2].startswith("-"):
            continue
        handle, _, description = match[2].partition(" - " if " - " in match[2] else " ")
        names[int(match[1])] = (handle.rstrip(","), description.strip(" -"), match[3] or "")
    return names


def read_as_orgs(path):
    orgs = {}
    for row in csv.reader(open_text(path)):
        if len(row) >= 4 and row[2].isdigit() and row[3]:
            orgs.setdefault(int(row[2]), row[3])
    return orgs


def read_as_types(path):
    return {int(row["asn"].upper().removeprefix("AS")): row["class"]
            for row in csv.DictReader(open_text(path))
            if row.get("class") and row["class"] != "Unknown"}


def read_delegations(files, families):
    """Extended statistics: registry|cc|type|start|value|date|status|opaque-id."""
    blocks = {4: [], 6: []}
    asns = {}
    for rir in RIRS:
        for line in open_text(files[f"delegated-{rir}.txt"]):
            part = line.strip().split("|")
            if len(part) < 7 or part[6] not in ("allocated", "assigned"):
                continue
            registry, country, kind, start, value, date, status = part[:7]
            if not date.isdigit() or date == "00000000":
                date = ""
            else:
                date = f"{date[:4]}-{date[4:6]}-{date[6:8]}"
            holder = f"{registry}:{part[7]}" if len(part) > 7 and part[7] else None
            record = (RIR_NAMES.get(registry, registry.upper()), country.strip(), date, status, holder)
            if kind == "asn":
                for asn in range(int(start), int(start) + int(value)):
                    asns[asn] = record
            elif kind == "ipv4":
                first = families[4].unit(start)
                blocks[4].append((first, first + int(value) - 1, record))
            elif kind == "ipv6" and int(value) <= 64:
                first = families[6].unit(start)
                blocks[6].append((first, first + (1 << (64 - int(value))) - 1, record))
    return blocks, asns


def read_locations(path, families, wanted):
    """DB-IP City Lite, already sorted. Returns {version: {shard: [(offset, place), ...]}}."""
    result = {4: collections.defaultdict(list), 6: collections.defaultdict(list)}
    end = {}
    for row in csv.reader(open_text(path)):
        if len(row) < 8:
            continue
        version = 6 if ":" in row[0] else 4
        family = families[version]
        country, region, city = row[3], row[4], row[5]
        if country in ("", "ZZ"):
            place = None
        else:
            try:
                place = (country, region, city, round(float(row[6]), 3), round(float(row[7]), 3))
            except ValueError:
                place = (country, region, city, None, None)
        for shard, offset, size in family.split(family.unit(row[0]), family.unit(row[1])):
            if shard not in wanted[version]:
                continue
            entries = result[version][shard]
            covered = end.get((version, shard), 0)
            if offset < covered:                         # finer than a /64, or overlapping
                size -= covered - offset
                offset = covered
                if size <= 0:
                    continue
            if offset > covered:
                entries.append((covered, None))
            if not entries or entries[-1][1] != place:
                entries.append((offset, place))
            end[version, shard] = offset + size
    for (version, shard), covered in end.items():
        if covered < families[version].shard_size:
            result[version][shard].append((covered, None))
    return result


def single_time_zones():
    """Countries with one time zone, from the system's tz database if it has one."""
    for folder in ("/usr/share/zoneinfo", "/usr/share/lib/zoneinfo"):
        table = Path(folder, "zone.tab")
        if table.exists():
            zones = collections.defaultdict(list)
            for line in table.read_text(encoding="utf-8").splitlines():
                if line and not line.startswith("#"):
                    country, _, zone = line.split("\t")[:3]
                    zones[country].append(zone)
            return {country: names[0] for country, names in zones.items() if len(names) == 1}
    log("warning: no tz database on this machine, so time zones are left out")
    return {}


# --------------------------------------------------------------------------
# Output
# --------------------------------------------------------------------------

def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as out:
        json.dump(data, out, ensure_ascii=False, separators=(",", ":"))
        out.write("\n")


class Table:
    """List of distinct values with their index."""

    def __init__(self):
        self.index = {}

    def add(self, value):
        return self.index.setdefault(value, len(self.index))

    def values(self):
        return list(self.index)


def holder_names(delegated_asns, asns):
    """Name the holder of a registry ID after the organisation of the ASNs under that ID."""
    names = collections.defaultdict(list)
    for asn, record in sorted(delegated_asns.items()):
        if record[4] and asns.get(asn, {}).get("org"):
            names[record[4]].append(asns[asn]["org"])
    return {holder: found[0] for holder, found in names.items()
            if len(set(found)) <= MAX_HOLDER_NAMES}


def build_asns(files, delegated):
    names = read_as_names(files["asn.txt"])
    orgs = read_as_orgs(files["asn-lite"])
    types = read_as_types(files["bgptools"]) if "bgptools" in files else {}
    asns = {}
    for asn in sorted(set(names) | {a for a in delegated if public_asn(a)}):
        handle, description, country = names.get(asn, ("", "", ""))
        org = description or orgs.get(asn, "")
        record = {"asn": asn, "name": handle, "org": org,
                  "country": country or delegated.get(asn, ("", ""))[1], "type": types.get(asn, "")}
        if asn in delegated:
            registry, registered_in, date, status, _ = delegated[asn]
            record["whois"] = {"org_name": org, "country": registered_in, "status": status,
                               "rir": registry, "created": date}
        asns[asn] = record
    return asns


def write_addresses(out, family, routes, blocks, locations, asns, holders, zones, updated):
    bgp = collections.defaultdict(list)
    for (unit, length), asn in routes.items():
        last = unit + (1 << (family.unit_bits - length)) - 1
        for shard, offset, _ in family.split(unit, last):
            bgp[shard].append((offset, length, asn))
    whois = collections.defaultdict(list)
    for first, last, record in blocks:
        for shard, offset, size in family.split(first, last):
            whois[shard].append((offset, size, record))

    counts = collections.Counter()
    for shard in sorted(set(bgp) | set(whois)):
        if not family.usable(shard):
            continue
        flat = [number for route in sorted(bgp[shard]) for number in route]
        used = sorted({route[2] for route in bgp[shard]})
        places, owners = Table(), Table()
        steps, indexes, at = [], [], 0
        for offset, place in locations.get(shard, ()):
            steps.append(offset - at)
            indexes.append(-1 if place is None else places.add(place))
            at = offset
        rows = []
        for offset, size, (registry, country, date, status, holder) in sorted(
                whois[shard], key=lambda row: row[:2]):
            name = holders.get(holder)
            rows.append([offset, size, registry, country, date, status,
                         owners.add(name) if name else -1])
        countries = {place[0] for place in places.index}
        write_json(out / f"{family.shard_name(shard)}.json", {
            "updated": updated,
            "asns": {str(a): [asns[a]["name"], asns[a]["org"], asns[a]["country"]]
                     for a in used if a in asns},
            "bgp": flat,
            "geoStep": steps, "geoPlace": indexes, "places": places.values(),
            "zones": {c: zones[c] for c in sorted(countries) if c in zones},
            "whois": rows, "holders": owners.values(),
        })
        counts["files"] += 1
        counts["bgp"] += len(bgp[shard])
        counts["geo"] += len(steps)
        counts["whois"] += len(rows)
    return counts


def write_asns(out, asns):
    groups = collections.defaultdict(dict)
    for asn, record in asns.items():
        groups[asn // ASN_BLOCK * ASN_BLOCK][str(asn)] = record
    for start, records in groups.items():
        name = f"{start}-{start + ASN_BLOCK - 1}"
        write_json(out / f"{name}.json", {"range": name, "asns": records})


def write_transfers(out, files, families):
    """Split the registries' logs the same way as the lookup files."""
    shards = collections.defaultdict(list)
    seen = collections.defaultdict(list)
    total = 0
    for name in OPTIONAL:
        if name not in files:
            continue
        for raw in json.loads(files[name].read_text(encoding="utf-8")).get("transfers", []):
            transfer, targets = clean_transfer(raw, families)
            if not targets:
                continue
            # Both registries log a transfer between regions, a few days apart at most.
            key = json.dumps([transfer.get(kind) for kind in ("asns", "ip4nets", "ip6nets")])
            day = datetime.date.fromisoformat(transfer["transfer_date"][:10])
            between_registries = transfer.get("source_rir") != transfer.get("recipient_rir")
            if any(other == day or (between_registries and abs((other - day).days) <= 7)
                   for other in seen[key]):
                continue
            seen[key].append(day)
            total += 1
            for target in targets:
                shards[target].append(transfer)
    for target, transfers in shards.items():
        transfers.sort(key=lambda item: item["transfer_date"])
        write_json(out / f"{target}.json", {"transfers": transfers})
    return total


def clean_transfer(raw, families):
    """Keep what the page shows, in one spelling: the five logs differ in small ways.

    Returns the record and the files it belongs in.
    """
    transfer = {"type": raw.get("type", "RESOURCE_TRANSFER")}
    targets = set()
    if not raw.get("transfer_date"):
        return transfer, targets
    for key in ("transfer_date", "source_registration_date"):
        if raw.get(key):        # LACNIC writes 2025-04-14 04:00:00.000-0700
            transfer[key] = re.sub(r"([+-]\d\d)(\d\d)$", r"\1:\2", raw[key].replace(" ", "T"))
    for key in ("source_rir", "recipient_rir"):
        if raw.get(key):
            transfer[key] = "RIPE NCC" if raw[key].startswith("RIPE") else raw[key]
    for key in ("source_organization", "recipient_organization"):
        if raw.get(key):
            transfer[key] = {k: raw[key][k] for k in ("name", "country_code") if raw[key].get(k)}

    for kind in ("asns", "ip4nets", "ip6nets"):
        groups = raw.get(kind) or []
        ranges = [item for sets in (groups if isinstance(groups, list) else [groups])
                  for item in sets.get("transfer_set") or sets.get("original_set") or []]
        cleaned = []
        for item in ranges:
            if kind == "asns":
                first, last = int(item["start"]), int(item["end"])
                cleaned.append({"start": first, "end": last})
                targets.update(f"asn/{block * ASN_BLOCK}-{(block + 1) * ASN_BLOCK - 1}"
                               for block in range(first // ASN_BLOCK, last // ASN_BLOCK + 1))
                continue
            family = families[4 if kind == "ip4nets" else 6]
            first, last = item["start_address"], item["end_address"]
            if family.version == 4:     # ARIN pads octets with zeros: 008.008.008.000
                first, last = (".".join(str(int(octet)) for octet in text.split("."))
                               for text in (first, last))
            cleaned.append({"start_address": str(family.address(first)),
                            "end_address": str(family.address(last))})
            targets.update(f"ipv{family.version}/{family.shard_name(shard)}"
                           for shard, _, _ in family.split(family.unit(first), family.unit(last)))
        if cleaned:
            cleaned.sort(key=lambda item: str(list(item.values())))
            transfer[kind] = {"transfer_set": cleaned}
    return transfer, targets


# --------------------------------------------------------------------------
# Checks
# --------------------------------------------------------------------------

def lookup_origin(folder, families, address):
    """Same longest-prefix match as ip-data.js."""
    family = families[6 if ":" in address else 4]
    unit = family.unit(address)
    shard, offset = unit >> family.offset_bits, unit & (family.shard_size - 1)
    path = folder / f"ipv{family.version}" / f"{family.shard_name(shard)}.json"
    if not path.exists():
        return None
    bgp = json.loads(path.read_text(encoding="utf-8"))["bgp"]
    best = (-1, None)
    for i in range(0, len(bgp), 3):
        start, length, asn = bgp[i:i + 3]
        size = 1 << min(family.unit_bits - length, family.offset_bits)
        if start <= offset < start + size and length > best[0]:
            best = (length, asn)
    return best[1]


def check(folder, families, asns, counts, minimum):
    problems = [f"only {counts[key]:,} {key} records, expected at least {least:,}"
                for key, least in minimum.items() if counts[key] < least]
    for address, expected in KNOWN_IPS.items():
        found = lookup_origin(folder, families, address)
        if found != expected:
            problems.append(f"{address} gives AS{found}, expected AS{expected}")
    for asn, word in KNOWN_ASNS.items():
        if word not in asns.get(asn, {}).get("name", "").upper():
            problems.append(f"AS{asn} is named {asns.get(asn, {}).get('name')!r}, expected {word}")
    if problems:
        raise BuildError("the new data failed its checks:\n  " + "\n  ".join(problems))


def install(new, data, folders):
    """Swap the new folders in, so stale files (such as the old .json.gz copies) go too."""
    for name in folders:
        target, old = data / name, data / f".{name}.old"
        shutil.rmtree(old, ignore_errors=True)
        if target.exists():
            target.rename(old)
        shutil.move(str(new / name), str(target))
        shutil.rmtree(old, ignore_errors=True)
    shutil.move(str(new / "ip-data-info.json"), str(data / "ip-data-info.json"))


def build(downloads, data, offline=False, minimum=MINIMUM, today=None):
    today = today or datetime.datetime.now(datetime.timezone.utc).date()
    families = {4: Family(4), 6: Family(6)}
    files = get_sources(downloads, offline, today)

    log("reading routes, delegations and AS names")
    routes = {4: read_routes(files["ris-ipv4.gz"], families[4]),
              6: read_routes(files["ris-ipv6.gz"], families[6])}
    blocks, delegated = read_delegations(files, families)
    asns = build_asns(files, delegated)
    holders = holder_names(delegated, asns)

    log("reading locations")
    wanted = {4: set(), 6: set()}
    for version, family in families.items():
        for unit, length in routes[version]:
            wanted[version].update(s for s, _, _ in family.split(
                unit, unit + (1 << (family.unit_bits - length)) - 1))
        for first, last, _ in blocks[version]:
            wanted[version].update(s for s, _, _ in family.split(first, last))
    locations = read_locations(files["city"], families, wanted)
    zones = single_time_zones()

    data.mkdir(parents=True, exist_ok=True)
    new = Path(tempfile.mkdtemp(prefix=".bgp-build-", dir=data))
    try:
        log("writing files")
        counts = collections.Counter(asns=len(asns))
        for version, family in families.items():
            written = write_addresses(new / f"ipv{version}", family, routes[version], blocks[version],
                                      locations[version], asns, holders, zones, today.isoformat())
            for key, value in written.items():
                counts[f"{key}{version}"] = value
        write_asns(new / "asn", asns)
        counts["transfers"] = write_transfers(new / "transfers", files, families)
        write_json(new / "ip-data-info.json", {"updated": today.isoformat(), "records": dict(counts)})
        check(new, families, asns, counts, minimum)

        folders = ["ipv4", "ipv6", "asn"]
        if counts["transfers"]:
            folders.append("transfers")
        size = sum(p.stat().st_size for p in new.rglob("*.json"))
        install(new, data, folders)
    finally:
        shutil.rmtree(new, ignore_errors=True)
    log("installed: " + ", ".join(f"{key} {value:,}" for key, value in sorted(counts.items()))
        + f", {size / 1e6:.0f} MB")
    return counts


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
