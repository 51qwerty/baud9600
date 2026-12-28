// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { heatLoad } = require('../files/assets/js/tools/btu-heat-load.js');
const { solvePower } = require('../files/assets/js/tools/volt-watt-amp.js');
const { linkBudget, rate } = require('../files/assets/js/tools/optical-link-budget.js');
const bom = require('../files/assets/js/tools/bom-assistant.js');
const near = (a, b, tolerance) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not close to ${b}`);

test('Heat load includes the weight of air', () => {
    const r = heatLoad(10, 20, 10, 12000);
    near(r.btuPerDegree, 36, 1e-9); // used to be 480
    near(r.risePerMinute, 5.556, 0.001);
    near(r.watts, 3516.85, 0.01);
    assert.equal(r.tons, 1);
});

test('Volts, watts and amps', () => {
    assert.equal(solvePower('wattage', { voltage: 120, amperage: 10 }, false, 1), 1200);
    near(solvePower('amperage', { voltage: 208, wattage: 7205 }, true, 1), 20, 0.01);
    near(solvePower('voltage', { wattage: 1080, amperage: 10 }, false, 0.9), 120, 1e-9);
});

const link = extra => linkBudget({
    module: '10GBASE-LR', fiber: 'OS2', km: 2, connectorPairs: 2, connectorLoss: 0.75,
    fusionSplices: 0, mechanicalSplices: 0, safetyMargin: 3, ...extra
});

test('Optical link budget', () => {
    near(link().budget, 6.2, 1e-9);
    near(link().margin, 0.9, 1e-9);
    near(link({ safetyMargin: 0, connectorLoss: 0 }).margin, 5.4, 1e-9); // 0 used to be replaced by the default
    assert.equal(rate(link({ km: 1, connectorPairs: 0 }))[1], 'PASS');
    assert.equal(rate(link({ module: '1000BASE-SX', fiber: 'OM3', km: 0.6, connectorPairs: 0 }))[1], 'TOO FAR');
    const er = link({ module: '10GBASE-ER', km: 5 });
    assert.equal(er.overload, true); // Cisco: attenuator needed on short links
    assert.equal(link({ module: '10GBASE-ER', km: 30 }).overload, false);
});

test('BOM catalogs load from the published files', () => {
    const base = path.join(__dirname, '../files/data/hardware');
    const read = (...p) => JSON.parse(fs.readFileSync(path.join(base, ...p)));
    const listed = read('servers', 'catalog.json').products.find(p => p.key === 'PowerEdge-R750');
    const server = bom.mergeProduct(listed, read('servers', 'dell.json').products['PowerEdge-R750']);
    assert.equal(server.components.ram[0].capacityGb, 32);
    const shared = JSON.parse(atob(bom.encodeBuild([{ ...bom.applySharedComponents(server), category: 'servers', quantity: 2 }]))).devices[0];
    assert.equal(shared.quantity, 2);
    const restored = bom.applySharedComponents(server, shared.components);
    assert.deepEqual(restored.components.cpu.map(c => [c.id, c.quantity]), [['Xeon-Gold-6338', 2]]);
});

test('BOM CSV import', () => {
    const plain = bom.devicesFromCsv('Model,Vendor,Qty,Power\r\n"Switch, 48 port",Acme,2,150\r\n');
    assert.deepEqual([plain[0].name, plain[0].quantity, plain[0].power], ['Switch, 48 port', 2, 150]);
    const own = bom.devicesFromCsv([
        'Category,Vendor,Make,Model,Component,Device Qty,Component Qty,Power(W),BTU,TDP,Rack Units,Datasheet URL',
        'servers,Dell,R750,R750,Chassis,2,1,1500,5118,1600,4,',
        'servers,Dell,R750,R750,cpu: Xeon,2,2,820,2798,820,0,'
    ].join('\n'));
    assert.equal(own.length, 1); // components used to become extra devices
    assert.deepEqual([own[0].quantity, own[0].power, own[0].rackUnits], [2, 1160, 2]);
});

test('BOM catalogs match their vendor files', () => {
    const base = path.join(__dirname, '../files/data/hardware');
    const read = (...p) => JSON.parse(fs.readFileSync(path.join(base, ...p)));
    const { platforms } = read('platforms.json');
    for (const [category, { vendors }] of Object.entries(bom.CONFIG.categories)) {
        const files = fs.readdirSync(path.join(base, category)).filter(f => f !== 'catalog.json').map(f => f.replace('.json', ''));
        assert.deepEqual([...vendors].sort(), files.sort(), `${category}: vendor files loaded by the page`);
        const details = {};
        vendors.forEach(v => Object.entries(read(category, `${v}.json`).products).forEach(([key, p]) => {
            assert.ok(!details[key], `${category}/${key} is defined twice`);
            details[key] = p;
        }));
        const listed = read(category, 'catalog.json').products;
        assert.deepEqual(listed.map(p => p.key).sort(), Object.keys(details).sort(), `${category}: catalog.json lists every product once`);
        listed.forEach(entry => {
            const p = bom.mergeProduct(entry, details[entry.key]);
            const name = `${category}/${p.key}`;
            assert.ok(p.vendor && p.name && (p.chassis?.basePower || p.power) > 0, `${name}: vendor, name and power`);
            assert.ok(p.powerBasis || p.chassis?.powerBasis, `${name}: says what its power figure means`);
            assert.ok(!p.chassis?.socket || platforms[p.chassis.socket], `${name}: known socket`);
            (p.components?.cpu || []).forEach(c => assert.ok(!c.socket || c.socket === p.chassis.socket, `${name}: ${c.id} fits the socket`));
            Object.values(p.components || {}).flat().forEach(c => assert.ok(c.quantity <= c.maxQuantity, `${name}: ${c.id} quantity`));
        });
    }
});
