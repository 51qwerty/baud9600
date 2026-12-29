/*
 * Route lookups for the BGP Route Viewer, in the files written by
 * scripts/build_bgp_routes.py. The file format is described at the top of that script.
 *
 *   await BgpRoutes.lookup('ipv4' | 'ipv6', address, prefixLength) -> { updated, routes }
 *   await BgpRoutes.lookup('asn', number) -> { updated, routes }
 *
 * A route is { prefix, origin_as, as_path, next_hop, peer, communities }.
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory(require('./ip-data.js'));
    else root.BgpRoutes = factory(root.IpData);
})(typeof self !== 'undefined' ? self : this, function (IpData) {
    'use strict';

    const NONE = { updated: null, routes: [] };

    /** One route per peer. pathIds and communityIds hold an index per peer, -1 for none. */
    function expand(prefix, peers, paths, pathIds, communities, communityIds) {
        const routes = [];
        peers.forEach(([asn, address], i) => {
            if (pathIds[i] < 0) return;
            const rest = paths[pathIds[i]];
            const path = [asn].concat(rest ? rest.split(' ').map(hop => /^\d+$/.test(hop) ? Number(hop) : hop) : []);
            const list = communityIds && communityIds[i] >= 0 ? communities[communityIds[i]].split(' ') : [];
            routes.push({
                prefix, origin_as: path[path.length - 1], as_path: path,
                next_hop: address,       // the collector's sessions are direct, so this is the peer
                peer: 'AS' + asn, communities: list
            });
        });
        return routes;
    }

    /** The most specific prefix that contains the address and is no longer than maxLength. */
    function find(data, where, maxLength) {
        const { unitBits, offsetBits } = where.family;
        let best = -1;
        for (let i = 0; i < data.routes.length; i += 3) {
            if (data.routes[i] > where.offset) break;
            const length = data.routes[i + 1];
            const size = Math.pow(2, Math.min(unitBits - length, offsetBits));
            if (length <= maxLength && where.offset < data.routes[i] + size
                && (best < 0 || length > data.routes[best + 1])) best = i;
        }
        return best;
    }

    async function lookupAddress(address, maxLength) {
        const where = IpData.locate(address);
        if (!where) throw new Error('Invalid IP address');
        const data = await IpData.load('/bgp-routes/' + where.family.folder + '/' + where.name + '.json');
        const at = data ? find(data, where, maxLength === undefined ? 128 : maxLength) : -1;
        if (at < 0) return NONE;
        const prefix = IpData.formatPrefix(where.family, where.shard, data.routes[at], data.routes[at + 1]);
        const view = data.views[data.routes[at + 2]];
        const n = data.peers.length;
        return {
            updated: data.updated,
            routes: expand(prefix, data.peers, data.paths, view.slice(0, n), data.communities, view.slice(n))
        };
    }

    async function lookupAsn(asn) {
        const data = await IpData.load('/bgp-routes/asn/' + IpData.asnFile(asn) + '.json');
        const groups = data && data.asns[String(asn)];
        if (!groups) return NONE;
        const routes = [];
        for (const group of groups) {
            const peers = data.peers[group[0]];
            for (const prefix of group[group.length - 1]) {
                for (const route of expand(prefix, peers, data.paths, group.slice(1, -1))) routes.push(route);
            }
        }
        return { updated: data.updated, routes };
    }

    function lookup(type, value, maxLength) {
        return type === 'asn' ? lookupAsn(value) : lookupAddress(value, maxLength);
    }

    return { lookup };
});
