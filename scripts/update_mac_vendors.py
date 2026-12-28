#!/usr/bin/env python3
"""Refresh the vendor database behind the MAC Address OUI Lookup tool.

Downloads the five public assignment lists from the IEEE Registration Authority
and writes files/assets/js/mac_address_vendor_database.json, an array of:

    {"macPrefix": "8C:1F:64:76:B", "vendorName": "Wherible GPS, Inc.",
     "private": false, "blockType": "MA-S", "lastUpdate": "2025/12/29"}

IEEE does not publish assignment dates. "lastUpdate" is carried over from the
previous data while a prefix keeps its vendor; a new or renamed prefix gets the
date of the run that first saw it. A site build starts from the committed file
every time, so it passes --dates-from with the published copy to keep the dates
recorded by earlier builds.

If any list cannot be downloaded or looks wrong, the script exits with status 1
and leaves the existing file untouched. Standard library only.

    python scripts/update_mac_vendors.py
    python scripts/update_mac_vendors.py --source-dir DIR    # CSVs already on disk
"""
import argparse
import csv
import datetime
import io
import json
import os
import re
import sys
import time
import urllib.request
from pathlib import Path

BASE_URL = 'https://standards-oui.ieee.org/'
# Block type: (path on the IEEE server, hex digits in an assignment)
REGISTRIES = {
    'MA-L': ('oui/oui.csv', 6),
    'MA-M': ('oui28/mam.csv', 7),
    'MA-S': ('oui36/oui36.csv', 9),
    'IAB': ('iab/iab.csv', 9),
    'CID': ('cid/cid.csv', 6),
}
COLUMNS = ['Registry', 'Assignment', 'Organization Name', 'Organization Address']
OUTPUT = Path(__file__).resolve().parent.parent / 'files/assets/js/mac_address_vendor_database.json'
# Assignments are almost never withdrawn, so a list much shorter than the last
# one is a partial download.
MIN_SHARE_OF_PREVIOUS = 0.9
USER_AGENT = 'Mozilla/5.0 (compatible; mac-vendor-update/1.0)'
ATTEMPTS = 3


class UpdateError(Exception):
    pass


def download(url):
    request = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
    for attempt in range(1, ATTEMPTS + 1):
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                return response.read().decode('utf-8-sig')
        except (OSError, ValueError) as error:
            if attempt == ATTEMPTS:
                raise UpdateError(f'could not download {url}: {error}') from error
            time.sleep(5 * attempt)


def parse_registry(text, block_type):
    """Return {hex assignment: [vendor names]} for one IEEE CSV list."""
    digits = REGISTRIES[block_type][1]
    rows = csv.reader(io.StringIO(text, newline=''))
    if next(rows, None) != COLUMNS:
        raise UpdateError(f'{block_type}: the first line is not the expected IEEE header')
    owners = {}
    for row in rows:
        if not row:
            continue
        if len(row) != len(COLUMNS) or row[0] != block_type or \
                not re.fullmatch(f'[0-9A-F]{{{digits}}}', row[1]):
            raise UpdateError(f'{block_type}: unexpected row {row}')
        name = ' '.join(row[2].split())
        names = owners.setdefault(row[1], [])
        if name and name not in names:
            names.append(name)
    return owners


def format_prefix(assignment):
    return ':'.join(assignment[i:i + 2] for i in range(0, len(assignment), 2))


def name_key(name):
    """Ignore punctuation, spacing and case, which vary without a change of vendor."""
    return re.sub(r'[\W_]+', '', name).casefold()


def build_entries(registries, previous, today):
    """Combine parsed lists into the site's format, reusing dates from `previous`."""
    known = {e['macPrefix']: (name_key(e['vendorName']), e['lastUpdate']) for e in previous}
    entries = {}
    for block_type, owners in registries.items():
        for assignment, names in owners.items():
            prefix = format_prefix(assignment)
            if prefix in entries:
                raise UpdateError(f'{prefix} is in both {entries[prefix]["blockType"]} and {block_type}')
            # A few very old prefixes were given to more than one organization
            vendor = ' / '.join(sorted(names))
            old_name, old_date = known.get(prefix, (None, None))
            unchanged = old_name in {name_key(n) for n in [vendor, *names]}
            entries[prefix] = {
                'macPrefix': prefix,
                'vendorName': vendor,
                # The page shows "N/A (Private)" for these. When IEEE itself lists
                # the owner as "Private", that is already the vendor name.
                'private': not vendor,
                'blockType': block_type,
                'lastUpdate': old_date if unchanged else today,
            }
    return [entries[prefix] for prefix in sorted(entries)]


def check_sizes(registries, previous):
    for block_type, owners in registries.items():
        before = sum(e['blockType'] == block_type for e in previous)
        if not owners or len(owners) < before * MIN_SHARE_OF_PREVIOUS:
            raise UpdateError(f'{block_type}: only {len(owners)} assignments, previously {before}')


def write_atomically(path, entries):
    temporary = path.with_name(path.name + '.tmp')
    temporary.write_text(json.dumps(entries, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    os.replace(temporary, path)


def main(argv=None):
    parser = argparse.ArgumentParser(description='Refresh the MAC vendor database from the IEEE lists.')
    parser.add_argument('--output', type=Path, default=OUTPUT)
    parser.add_argument('--source-dir', type=Path, help='read the IEEE CSV files from this folder')
    parser.add_argument('--dates-from', metavar='URL', help='published copy of the database to take dates from')
    args = parser.parse_args(argv)

    try:
        previous = json.loads(args.output.read_text(encoding='utf-8')) if args.output.exists() else []
        registries = {}
        for block_type, (path, _) in REGISTRIES.items():
            if args.source_dir:
                text = (args.source_dir / Path(path).name).read_text(encoding='utf-8-sig')
            else:
                text = download(BASE_URL + path)
            registries[block_type] = parse_registry(text, block_type)
            print(f'{block_type}: {len(registries[block_type]):,} assignments')
        check_sizes(registries, previous)

        dated = previous
        if args.dates_from:
            try:
                dated = json.loads(download(args.dates_from))
            except (UpdateError, ValueError) as error:
                print(f'Using dates from {args.output.name} instead: {error}', file=sys.stderr)
        today = datetime.datetime.now(datetime.timezone.utc).strftime('%Y/%m/%d')
        entries = build_entries(registries, dated, today)
        write_atomically(args.output, entries)
    except (UpdateError, OSError, ValueError) as error:
        print(f'MAC vendor database not updated: {error}', file=sys.stderr)
        return 1

    before = {e['macPrefix'] for e in previous}
    after = {e['macPrefix'] for e in entries}
    print(f'Wrote {len(entries):,} entries to {args.output} '
          f'({len(after - before):,} added, {len(before - after):,} removed)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
