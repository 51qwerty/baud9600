# Baud 9600

A comprehensive, browser-based toolkit and reference hub for network engineers, wireless architects, and systems administrators.

**Live Site:** [baud9600.com](https://baud9600.com/)

## Overview

Baud 9600 provides a suite of interactive calculators, packet/protocol visualizers, RF modeling tools, and technical reference guides designed to streamline day-to-day network engineering, troubleshooting, and infrastructure planning.

## Key Features

- **Ethernet & IP Tools:** IPv4/IPv6 subnet calculators, BGP/OSPF planners and debuggers, packet/TCPDump visualizers, MTU fragmentation analyzers, LACP/ECMP hash calculators, and MAC OUI lookups.
- **Performance & Diagnostics:** TCP throughput and optimal window calculators, BDP & bufferbloat tools, CLI output analyzers, DHCP Option 43 builders, and power/BTU heatload converters.
- **Wireless & RF Engineering:** Predictive and active Wi-Fi survey tools, Free Space Path Loss (FSPL), Fresnel zone calculators, SNR/dBm converters, and AP deployment estimators.
- **Security & SysAdmin:** Firewall policy and ACL conflict analyzers, RPKI ROA validators, Cisco Type 7 decoders, SSL/TLS certificate decoders, cron expression builders, and network namespace visualizers.
- **Hardware & Reference:** Dynamic network diagramming, BOM assistant, IETF RFC summaries, vendor CLI command comparisons, and copper/fiber termination guides.
- **Internationalization:** Multi-language support across 40+ languages.

## Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/baud9600.git
   cd baud9600
   ```

2. **Install dependencies & run locally:**

This repository uses nikola (https://getnikola.com/) to build the static content thats hosted.

3. **Build the BGP lookup data:** the BGP/IP WHOIS, What's My IP and BGP Route Viewer pages read files that are generated, not committed.
   ```bash
   python3 scripts/build_bgp_data.py
   python3 scripts/build_bgp_routes.py
   ```
   They download about 300 MB and take about four minutes. The website build runs them too, on every deploy. The sources and file formats are described at the top of each script.

## Contributing

Contributions, bug reports, and new tool suggestions are welcome! Please open an issue to discuss major changes before submitting a pull request.

## Disclaimer & License

All tools and contents are provided "as is" without warranty or support. All calculation results are best effort. See the `LICENSE` file for licensing details.