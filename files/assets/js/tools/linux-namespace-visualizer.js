/**
 * Baud 9600 - Linux Network Namespace & veth Visualizer.
 * Draws as soon as command output is pasted. Reads "ip netns list", "ip link" and "ip addr",
 * plus "ip -all netns exec ip addr", which prints every namespace under a "netns:" heading.
 */
(function () {
'use strict';

const BRIDGE_NAME = /^(br|docker|virbr|lxcbr|lxdbr|vmbr|cni|cbr)/;

/** "red (id: 0)" lines → [{name, id}]. */
function parseNamespaces(text) {
    return text.split('\n').map(line => /^\s*([^\s(]+)(?:\s+\(id:\s*(\d+)\))?/.exec(line)).filter(Boolean)
        .filter(m => m[1] !== 'default' && m[1] !== 'root')
        .map(m => ({ name: m[1], id: m[2] === undefined ? null : Number(m[2]) }));
}

/** Add the interfaces found in "ip link" or "ip addr" output to `found`. */
function parseInterfaces(text, found) {
    let ns = 'root';
    let current = null;
    text.split('\n').forEach(line => {
        const heading = /^\s*netns:\s*(\S+)/.exec(line);
        if (heading) { ns = heading[1]; current = null; return; }
        const m = /^\s*(\d+):\s+([^\s:@]+)(?:@([^\s:]+))?:/.exec(line);
        if (m) {
            const key = ns + '/' + m[2];
            if (!found.has(key)) found.set(key, { key, ns, index: Number(m[1]), name: m[2], peer: null, ips: [], master: null, peerNs: null, kind: null });
            current = found.get(key);
            if (m[3] && m[3] !== 'NONE') current.peer = m[3];
        }
        if (!current) return;
        const word = re => (re.exec(line) || [])[1];
        current.master = word(/\bmaster\s+(\S+)/) || current.master;
        current.peerNs = word(/\blink-netns\s+(\S+)/) || current.peerNs;
        const id = word(/\blink-netnsid\s+(\d+)/);
        if (id !== undefined) current.peerNsId = Number(id);
        const ip = word(/\binet6?\s+(\S+)/);
        if (ip && !/^fe80:/i.test(ip) && !current.ips.includes(ip)) current.ips.push(ip);
        const kind = word(/^\s+(veth|bridge|vlan)\b/); // "ip -d link" names the type
        if (kind) current.kind = kind;
    });
    return found;
}

/** Work out namespaces, interface types, and which interfaces are connected. */
function buildTopology(nsText, linkText, addrText) {
    const listed = parseNamespaces(nsText);
    const found = parseInterfaces(addrText, parseInterfaces(linkText, new Map()));
    const all = [...found.values()];
    const masters = new Set(all.filter(i => i.master).map(i => i.ns + '/' + i.master));
    const nsNames = new Set(['root'].concat(listed.map(n => n.name), all.map(i => i.ns)));
    const links = [];
    const joined = new Set();

    all.slice().forEach(i => {
        const near = i.peer && found.get(i.ns + '/' + i.peer);
        const far = i.peer && /^if(\d+)$/.exec(i.peer);
        const veth = i.kind === 'veth' || (near && near.peer === i.name) || (far && i.kind !== 'vlan');
        i.type = i.kind === 'bridge' || masters.has(i.key) || (!i.peer && BRIDGE_NAME.test(i.name)) ? 'bridge' : veth ? 'veth' : i.name === 'lo' ? 'lo' : 'eth';
        if (near) {
            const pair = [i.key, near.key].sort().join('|');
            if (!joined.has(pair)) { joined.add(pair); links.push({ from: i.key, to: near.key, type: veth ? 'veth-pair' : 'parent' }); }
        } else if (far) {
            // The other end is in another namespace: match it by interface number
            // Each namespace numbers its peers itself; "ip netns list" gives the root namespace's numbers
            const known = i.ns === 'root' && listed.find(n => n.id !== null && n.id === i.peerNsId);
            const peerNs = i.peerNs || (known && known.name);
            const index = Number(far[1]);
            let other = all.find(o => o !== i && o.index === index && o.peer === 'if' + i.index && (peerNs ? o.ns === peerNs : o.ns !== i.ns));
            if (!other) {
                const place = peerNs || (i.peerNsId === undefined ? 'unknown' : 'namespace id ' + i.peerNsId);
                nsNames.add(place);
                other = { key: place + '/#' + index, ns: place, name: 'interface ' + index, type: 'veth', ips: [], master: null };
                if (!found.has(other.key)) found.set(other.key, other); else other = found.get(other.key);
            }
            const pair = [i.key, other.key].sort().join('|');
            if (!joined.has(pair)) { joined.add(pair); links.push({ from: i.key, to: other.key, type: 'veth-pair' }); }
        }
    });
    const interfaces = [...found.values()].filter(i => i.type !== 'lo');
    interfaces.forEach(i => {
        const bridge = i.master && found.get(i.ns + '/' + i.master);
        links.push(bridge ? { from: i.key, to: bridge.key, type: 'member' } : { from: 'ns:' + i.ns, to: i.key, type: 'member' });
    });
    return { namespaces: [...nsNames], interfaces, links };
}

if (typeof document === 'undefined') { module.exports = { buildTopology }; return; }

const byId = id => document.getElementById(id);
const IDS = ['nsInput', 'linkInput', 'addrInput'];
let graph = null;

const box = (shape, width, height, color) => ({
    label: 'data(label)', 'text-wrap': 'wrap', shape, width, height, 'background-color': color, color: '#fff',
    'font-size': 11, 'text-valign': 'center', 'text-halign': 'center'
});
const STYLE = [
    { selector: 'node[type="ns"]', style: Object.assign(box('roundrectangle', 120, 50, '#0a3d62'), { 'font-weight': 'bold' }) },
    { selector: 'node[id="ns:root"]', style: { 'background-color': '#28a745' } },
    { selector: 'node[type="veth"]', style: Object.assign(box('ellipse', 120, 56, '#4facfe'), { color: '#06283d' }) },
    { selector: 'node[type="bridge"]', style: Object.assign(box('diamond', 130, 80, '#f7971e'), { color: '#3a2000' }) },
    { selector: 'node[type="eth"]', style: box('roundrectangle', 110, 44, '#6c757d') },
    { selector: 'edge', style: { 'curve-style': 'bezier', 'line-color': '#555', width: 2 } },
    { selector: 'edge[type="veth-pair"]', style: { 'line-color': '#4facfe', width: 3, 'line-style': 'dashed' } },
    { selector: 'node:selected', style: { 'border-width': 3, 'border-color': '#ffd200' } }
];

function draw() {
    if (graph) { graph.destroy(); graph = null; }
    byId('cySection').style.display = 'none';
    const [ns, link, addr] = IDS.map(id => byId(id).value);
    if (!(ns + link + addr).trim()) return;
    const topology = buildTopology(ns, link, addr);
    if (!topology.interfaces.length && (link + addr).trim()) {
        throw AutoCalc.error('No interfaces found. Paste the full output, with lines such as "2: eth0: <BROADCAST,...>".', link.trim() ? 'linkInput' : 'addrInput');
    }
    if (typeof cytoscape === 'undefined') throw AutoCalc.error('The diagram library could not be loaded. Check your connection, then reload the page.', 'linkInput');

    byId('cySection').style.display = 'block';
    byId('detailPanel').textContent = 'Click a node to see details.';
    graph = cytoscape({
        container: byId('cy'),
        elements: topology.namespaces.map(n => ({ data: { id: 'ns:' + n, label: n === 'root' ? 'root\nnamespace' : n, type: 'ns', detail: 'Namespace: ' + n } }))
            .concat(topology.interfaces.map(i => ({ data: {
                id: i.key, label: [i.name].concat(i.ips).join('\n'), type: i.type,
                detail: [i.name, 'Type: ' + i.type, 'Namespace: ' + i.ns].concat(i.ips.length ? 'IPs: ' + i.ips.join(', ') : [], i.master ? 'Bridge: ' + i.master : []).join('\n')
            } })), topology.links.map((l, n) => ({ data: { id: 'link' + n, source: l.from, target: l.to, type: l.type } }))),
        style: STYLE,
        layout: { name: 'cose', padding: 30, animate: false, nodeRepulsion: () => 40000, idealEdgeLength: () => 80 }
    });
    byId('detailPanel').style.whiteSpace = 'pre-line';
    graph.on('tap', 'node', ev => { byId('detailPanel').textContent = ev.target.data('detail'); });
}

const tool = AutoCalc.bind({ fields: IDS, results: ['cySection'], run: draw, share: false, copy: false });

const SAMPLE = [
    'red (id: 0)\nblue (id: 1)',
    `1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
3: br0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
5: veth-red@if4: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 master br0 state UP
    link/ether 9a:1f:00:00:00:05 brd ff:ff:ff:ff:ff:ff link-netns red
7: veth-blue@if6: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 master br0 state UP
    link/ether 9a:1f:00:00:00:07 brd ff:ff:ff:ff:ff:ff link-netns blue`,
    `2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 192.168.1.10/24 scope global eth0
3: br0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 10.0.1.1/24 scope global br0
netns: red
4: eth0@if5: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 10.0.1.2/24 scope global eth0
netns: blue
6: eth0@if7: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 10.0.1.3/24 scope global eth0`
];
window.loadSample = () => { IDS.forEach((id, n) => { byId(id).value = SAMPLE[n]; }); tool.update(); };
window.clearAll = () => { IDS.forEach(id => { byId(id).value = ''; }); tool.update(); };
})();
