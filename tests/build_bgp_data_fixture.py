"""Build a tiny data set for ip-data.test.js and check the script's safety net."""
import csv
import gzip
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import build_bgp_data as bgp

out = Path(sys.argv[1])
src, data = out / "downloads", out / "data"
src.mkdir()


def zipped(name, text):
    with gzip.open(src / name, "wt", encoding="utf-8") as handle:
        handle.write(text)


zipped("ris-ipv4.gz", """% RIS dump
15169\t8.8.8.0/24\t350
3356\t8.0.0.0/9\t350
64999\t8.8.8.0/24\t360
65551\t8.200.0.0/16\t300
3356\t8.200.0.0/24\t3
{15169,3356}\t8.201.0.0/16\t300
13335\t1.1.1.0/24\t340
3356\t1.1.1.0/24\t12
7018\t12.0.0.0/6\t300
3333\t193.0.0.0/21\t350
""")
zipped("ris-ipv6.gz", """% RIS dump
64000\t2606:4700:f::/48\t300
13335\t2606:4700:10::/48\t300
13335\t2606:4700:4700::/48\t300
15169\t2001:4860::/32\t300
""")
(src / "asn.txt").write_text("0 -Reserved AS-, ZZ\n3333 RIPE-NCC-AS Reseaux IP Europeens, NL\n3356 LEVEL3, US\n"
                             "7018 ATT, US\n13335 CLOUDFLARENET, US\n15169 GOOGLE - Google LLC, US\n")
for rir in bgp.RIRS:
    (src / f"delegated-{rir}.txt").write_text(f"2|{rir}|20261228|3|19830101|20261227|-0500\n")
with open(src / "delegated-arin.txt", "a") as handle:
    handle.write("arin|*|ipv4|*|2|summary\n"
                 "arin|US|asn|15169|1|20000330|assigned|google\n"
                 "arin|US|ipv4|8.8.8.0|256|20231228|allocated|google\n"
                 "arin|US|ipv6|2606:4700::|32|20111101|allocated|cf\n"
                 "arin||ipv4|8.9.0.0|256||available|\n")
with gzip.open(src / "dbip-city-lite-2026-12.csv.gz", "wt", newline="") as handle:
    csv.writer(handle).writerows([
        ["8.8.7.0", "8.8.7.255", "NA", "US", "Texas", "Dallas", "32.7767", "-96.797"],
        ["8.8.8.0", "8.8.8.255", "NA", "US", "California", "Mountain View", "37.4220", "-122.0850"],
        ["2606:4700:10::", "2606:4700:10:ffff:ffff:ffff:ffff:ffff", "NA", "US", "", "", "", ""]])
with gzip.open(src / "dbip-asn-lite-2026-12.csv.gz", "wt", newline="") as handle:
    csv.writer(handle).writerow(["8.8.8.0", "8.8.8.255", "15169", "Google LLC"])
transfer = {"type": "RESOURCE_TRANSFER", "transfer_date": "2020-01-02T00:00:00Z",
            "source_organization": {"name": "A"}, "recipient_organization": {"name": "B"},
            "ip4nets": {"transfer_set": [{"start_address": "008.008.008.000", "end_address": "008.008.008.255"}]}}
same_in_lacnic = dict(transfer, transfer_date="2020-01-04 04:00:00.000-0700", source_rir="ARIN",
                      recipient_rir="LACNIC", ip4nets=[{"transfer_set": [
                          {"start_address": "8.8.8.0", "end_address": "8.8.8.255"}]}])
(src / "transfers-arin.json").write_text(json.dumps({"transfers": [transfer]}))
(src / "transfers-lacnic.json").write_text(json.dumps({"transfers": [same_in_lacnic]}))

few = {key: 1 for key in bgp.MINIMUM}
bgp.build(src, data, offline=True, minimum=few)
before = sorted(p.relative_to(data) for p in data.rglob("*"))

# A build that fails its checks must leave the installed data alone.
try:
    bgp.build(src, data, offline=True, minimum=dict(few, bgp4=1000))
except bgp.BuildError as error:
    assert "bgp4" in str(error)
else:
    raise AssertionError("a tiny data set passed the size check")
assert before == sorted(p.relative_to(data) for p in data.rglob("*"))
