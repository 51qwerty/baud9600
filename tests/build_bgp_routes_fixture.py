"""Write two tiny MRT routing tables and build them, for bgp-routes.test.js."""
import bz2
import ipaddress
import struct
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import build_bgp_routes as bgp

out = Path(sys.argv[1])
src, data = out / "downloads", out / "data"
src.mkdir()
TIME = 1798459200       # 2026-12-28 12:00 UTC


def record(subtype, body):
    return struct.pack(">IHHI", TIME, 13, subtype, len(body)) + body


def table(name, subtype, peers, routes):
    body = b"\0" * 6 + struct.pack(">H", len(peers))
    for asn, address in peers:
        packed = ipaddress.ip_address(address).packed
        body += bytes([2 | (len(packed) == 16)]) + b"\0" * 4 + packed + struct.pack(">I", asn)
    result = record(1, body)
    for prefix, views in routes:
        network = ipaddress.ip_network(prefix)
        body = b"\0" * 4 + bytes([network.prefixlen])
        body += network.network_address.packed[:(network.prefixlen + 7) // 8] + struct.pack(">H", len(views))
        for peer, (path, communities) in views.items():
            value = bytes([2, len(path)]) + struct.pack(f">{len(path)}I", *path)
            attributes = bytes([0x40, 2, len(value)]) + value
            if communities:
                value = struct.pack(f">{len(communities)}H", *communities)
                attributes += struct.pack(">BBH", 0xD0, 8, len(value)) + value
            body += struct.pack(">HIH", peer, 0, len(attributes)) + attributes
        result += record(subtype, body)
    (src / name).write_bytes(bz2.compress(result))


def seen_by_all(asns, *tail):
    return {i: ((asn, *tail), ()) for i, asn in enumerate(asns)}


asns4 = [asn for asn in bgp.PREFERRED[4][:5]]
google = seen_by_all(asns4, 15169)
google[0] = ((7018, 3356, 3356, 15169), (7018, 5000, 7018, 37232))
table("routeviews-ipv4.bz2", 2, [(asn, f"192.0.2.{i + 1}") for i, asn in enumerate(asns4)], [
    ("1.1.1.0/24", seen_by_all(asns4, 13335)),
    ("8.0.0.0/9", seen_by_all(asns4, 3356)),
    ("8.8.8.0/24", google),
    ("8.8.9.0/24", {0: ((7018, 64000), ())}),       # one peer only: left out
] + [(f"9.{n}.0.0/16", seen_by_all(asns4, 3356)) for n in range(20)])
asns6 = [asn for asn in bgp.PREFERRED[6][:5]]
table("routeviews-ipv6.bz2", 4, [(asn, f"2001:db8::{i + 1}") for i, asn in enumerate(asns6)], [
    ("2001:4860::/32", seen_by_all(asns6, 15169)),
    ("2606:4700:4700::/48", seen_by_all(asns6, 13335)),
    ("2606:4700:4701::/48", seen_by_all(asns6, 64000)),
])
bgp.build(src, data, offline=True, minimum={4: 1, 6: 1})
try:
    bgp.build(src, data, offline=True, minimum={4: 100, 6: 1})
except bgp.BuildError:
    assert (data / "bgp-routes" / "ipv4" / "8.json").exists()
else:
    raise AssertionError("a tiny table passed the size check")
