#!/usr/bin/env python3
"""Build the location data behind the Traceroute Visualizer.

Downloads two free DB-IP databases (updated monthly, no account needed) and writes
one small gzipped JSON file per first octet, so that the page only fetches the parts of the
address space that a traceroute passes through:

    files/data/geoip/8.json.gz    covers 8.0.0.0 - 8.255.255.255
    files/data/geoip/index.json   data month, source and the octets that have a file

The page unpacks the files itself, which keeps the site about 60 MB smaller than plain
JSON would. Each octet file looks like this:

    {"geo": {"starts": [...], "ids": [...]},
     "asn": {"starts": [...], "ids": [...]},
     "locations": [[country code, region, city, latitude, longitude], ...],
     "networks": [[AS number, organisation], ...]}

"starts" holds the first address of each range as the distance from the range before
it (the first one counts from x.0.0.0). A range runs until the next one starts. "ids"
points into "locations" or "networks"; -1 means nothing is known.
files/assets/js/tools/traceroute-geo.js reads this format.

Usage:
    python scripts/build_geoip.py
    python scripts/build_geoip.py --city city.csv.gz --asn asn.csv.gz   # use local files

Only the Python standard library is needed.

Data: IP Geolocation by DB-IP (https://db-ip.com), CC BY 4.0. The licence requires a
link to DB-IP on every page that shows the data.
"""
import argparse
import csv
import datetime
import gzip
import json
import re
import shutil
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "https://download.db-ip.com/free"
CITY, ASN = "dbip-city-lite", "dbip-asn-lite"

# A cut-off or reformatted download must fail here instead of reaching the site.
MIN_CITY_RANGES = 1_000_000
MIN_ASN_RANGES = 200_000
# Large, stable networks that both databases must place correctly.
KNOWN = {"8.8.8.8": ("US", 15169), "1.1.1.1": (None, 13335), "193.0.6.139": ("NL", 3333)}


def months(today):
    """This month, then the one before: DB-IP publishes on about the first."""
    previous = today.replace(day=1) - datetime.timedelta(days=1)
    return [today.strftime("%Y-%m"), previous.strftime("%Y-%m")]


def fetch(url, target):
    """Download to `target`. Returns whether that worked."""
    partial = target.with_name(target.name + ".part")
    request = urllib.request.Request(url, headers={"User-Agent": "geoip-build/1.0"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=60) as response, open(partial, "wb") as out:
                shutil.copyfileobj(response, out)
                expected = response.headers.get("Content-Length")
            if expected and partial.stat().st_size != int(expected):
                raise OSError("download was cut off")
            partial.replace(target)
            return True
        except urllib.error.HTTPError as error:
            problem = error
            if error.code == 404:    # Not published yet, so trying again won't help
                break
        except OSError as error:
            problem = error
        if attempt < 3:
            time.sleep(5 * 2 ** attempt)
    print(f"Could not download {url}: {problem}")
    return False


def get_databases(folder):
    """Return (month, city file, ASN file), both from the same month."""
    folder.mkdir(parents=True, exist_ok=True)
    wanted = months(datetime.datetime.now(datetime.timezone.utc).date())
    for month in wanted:
        paths = []
        for name in (CITY, ASN):
            path = folder / f"{name}-{month}.csv.gz"
            if not path.exists():
                print(f"Downloading {path.name}")
                if not fetch(f"{BASE_URL}/{path.name}", path):
                    break
            paths.append(path)
        else:
            return (month, *paths)
    raise SystemExit("Could not get DB-IP files for " + " or ".join(wanted))


def ip_number(text):
    a, b, c, d = map(int, text.split("."))
    return a << 24 | b << 16 | c << 8 | d


def location(row):
    country, region, city, lat, lon = row[3:8]
    if country in ("", "ZZ"):
        return None
    # "Little Rock (River Mountain)" names a district, which is finer than the data is.
    city = re.sub(r"\s*\(.*\)$", "", city)
    lat, lon = round(float(lat or 0), 2), round(float(lon or 0), 2)
    if lat == 0 and lon == 0:
        lat = lon = None
    return (country, region, city, lat, lon)


def network(row):
    return (int(row[2]), row[3]) if row[2] not in ("", "0") else None


def read_ranges(path, convert):
    """Yield (first address, last address, value) for the IPv4 rows, in file order."""
    with gzip.open(path, "rt", encoding="utf-8", newline="") as lines:
        for row in csv.reader(lines):
            if ":" not in row[0]:
                yield ip_number(row[0]), ip_number(row[1]), convert(row)


class Table:
    """The ranges of one database within one octet."""

    def __init__(self, octet):
        self.base = octet << 24
        self.starts, self.ids, self.values = [], [], {}

    def add(self, start, value):
        index = -1 if value is None else self.values.setdefault(value, len(self.values))
        if self.ids and self.ids[-1] == index:
            return
        self.starts.append(start - self.base)
        self.ids.append(index)

    def ranges(self):
        steps = [b - a for a, b in zip([0] + self.starts, self.starts)]
        return {"starts": steps, "ids": self.ids}


def build_tables(rows, minimum, label):
    """Split sorted ranges by first octet. Gaps between ranges become "unknown"."""
    tables, count, following = {}, 0, 0

    def add(start, end, value):
        for octet in range(start >> 24, (end >> 24) + 1):
            table = tables.setdefault(octet, Table(octet))
            table.add(max(start, octet << 24), value)

    for start, end, value in rows:
        if start < following or end < start:
            raise SystemExit(f"{label}: ranges overlap or are out of order")
        if start > following:
            add(following, start - 1, None)
        add(start, end, value)
        following = end + 1
        count += 1
    if following < 1 << 32:
        add(following, (1 << 32) - 1, None)
    if count < minimum:
        raise SystemExit(f"{label}: only {count:,} IPv4 ranges, expected at least {minimum:,}")
    print(f"{label}: read {count:,} IPv4 ranges")
    return tables


def find(tables, address):
    number = ip_number(address)
    table = tables[number >> 24]
    index = -1
    for start, candidate in zip(table.starts, table.ids):
        if start > number - table.base:
            break
        index = candidate
    return None if index < 0 else list(table.values)[index]


def check_known(cities, networks):
    for address, (country, asn) in KNOWN.items():
        place, owner = find(cities, address), find(networks, address)
        if place is None or owner is None or owner[0] != asn or (country and place[0] != country):
            raise SystemExit(f"{address} looks wrong: {place}, {owner}")


def write(folder, month, cities, networks):
    """Write next to the old folder and swap, so that a failure keeps the old data."""
    fresh = folder.with_name(folder.name + ".new")
    shutil.rmtree(fresh, ignore_errors=True)
    fresh.mkdir(parents=True)

    def encode(data):
        return json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()

    octets, size = [], 0
    for octet, geo in sorted(cities.items()):
        if not geo.values:
            continue
        asn = networks[octet]
        # mtime=0 so that the same data always gives the same file
        packed = gzip.compress(encode({"geo": geo.ranges(), "asn": asn.ranges(),
                                       "locations": list(geo.values),
                                       "networks": list(asn.values)}), mtime=0)
        (fresh / f"{octet}.json.gz").write_bytes(packed)
        size += len(packed)
        octets.append(octet)
    (fresh / "index.json").write_bytes(encode({
        "month": month, "source": "IP Geolocation by DB-IP", "url": "https://db-ip.com",
        "license": "CC BY 4.0", "octets": octets}))
    if folder.exists():
        shutil.rmtree(folder)
    fresh.rename(folder)
    print(f"Wrote {len(octets)} files, {size / 1e6:.0f} MB, to {folder}")


def main():
    parser = argparse.ArgumentParser(description="Build the traceroute location data.")
    parser.add_argument("--city", type=Path, help="local DB-IP City Lite CSV (.csv.gz)")
    parser.add_argument("--asn", type=Path, help="local DB-IP ASN Lite CSV (.csv.gz)")
    parser.add_argument("--month", help="data month (YYYY-MM) to record for local files")
    parser.add_argument("--downloads", type=Path, default=ROOT / "downloads")
    parser.add_argument("--output", type=Path, default=ROOT / "files" / "data" / "geoip")
    args = parser.parse_args()
    if bool(args.city) != bool(args.asn):
        parser.error("give both --city and --asn, or neither")

    if args.city:
        month, city, asn = args.month, args.city, args.asn
    else:
        month, city, asn = get_databases(args.downloads)
    cities = build_tables(read_ranges(city, location), MIN_CITY_RANGES, "City")
    networks = build_tables(read_ranges(asn, network), MIN_ASN_RANGES, "ASN")
    check_known(cities, networks)
    write(args.output, month, cities, networks)


if __name__ == "__main__":
    main()
