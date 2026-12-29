/* BOM Assistant */
'use strict';

// Configuration
const CONFIG = {
    categories: {
        servers: { vendors: ['cisco', 'dell', 'hpe', 'lenovo', 'supermicro'], label: 'Servers', icon: '🖥️' },
        switches: { vendors: ['arista', 'cisco', 'edgecore', 'hpe', 'juniper', 'ubiquiti'], label: 'Switches', icon: '🔌' },
        routers: { vendors: ['cisco', 'juniper', 'mikrotik'], label: 'Routers', icon: '🌐' },
        firewalls: { vendors: ['cisco', 'fortinet', 'juniper', 'paloalto'], label: 'Firewalls', icon: '🔥' },
        desktops: { vendors: ['dell', 'hp', 'lenovo'], label: 'Desktops', icon: '🖱️' },
        laptops: { vendors: ['dell', 'hp', 'lenovo'], label: 'Laptops', icon: '💻' },
        storage: { vendors: ['dell', 'hpe', 'netapp', 'purestorage', 'qnap', 'synology'], label: 'Storage Arrays', icon: '💾' },
        'wireless-controllers': { vendors: ['cisco', 'hpe'], label: 'Wireless Controllers', icon: '📡' },
        'load-balancers': { vendors: ['f5', 'kemp'], label: 'Load Balancers', icon: '⚖️' }
    },
    cacheEnabled: true,
    cacheTTL: 3600000,
    btuConversion: 3.412,
    apiBase: null     // set by meta[name="bom-api-base"] at runtime
};

// Cache for loaded data
const dataCache = new Map();

// ==================== API Module ====================
// Initialized immediately; reads <meta name="bom-api-base"> to set CONFIG.apiBase.
const bomApi = (() => {
    const meta = typeof document === 'undefined' ? null : document.querySelector('meta[name="bom-api-base"]');
    if (meta && meta.content) {
        CONFIG.apiBase = meta.content.replace(/\/$/, ''); // strip trailing slash
    }

    async function get(path, params = {}) {
        if (!CONFIG.apiBase) return null;
        const url = new URL(CONFIG.apiBase + '/api/v1' + path);
        Object.entries(params).forEach(([k, v]) => {
            if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
        });
        const cacheKey = url.toString();
        if (CONFIG.cacheEnabled && dataCache.has(cacheKey)) {
            return dataCache.get(cacheKey);
        }
        try {
            const resp = await fetch(url.toString());
            if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${path}`);
            const data = await resp.json();
            if (CONFIG.cacheEnabled) {
                dataCache.set(cacheKey, data);
                setTimeout(() => dataCache.delete(cacheKey), CONFIG.cacheTTL);
            }
            return data;
        } catch (e) {
            console.error('bomApi.get error:', e);
            return null;
        }
    }

    return { get };
})();

// ==================== API Adapter Module ====================

/**
 * Convert a single SystemComponent dict (from API detail) to the legacy
 * component shape the wizard uses.
 */
function componentApiToLegacy(sc) {
    const comp = sc.component;
    const sp = comp.specs || {};
    const power = sp.tdp_w || sp.power_w || 0;
    const result = {
        id: comp.slug,
        name: comp.name,
        quantity: sc.default_quantity,
        maxQuantity: sc.max_quantity,
        power: power,
        tdp: power,
        price: comp.base_price || 0,
    };
    // CPU-specific
    if (sp.cores !== undefined) result.cores = sp.cores;
    if (sp.threads !== undefined) result.threads = sp.threads;
    if (sp.base_freq_ghz) result.baseFreq = `${sp.base_freq_ghz} GHz`;
    if (sp.socket) result.socket = sp.socket;
    // RAM-specific
    if (sp.capacity_gb !== undefined) result.capacity = `${sp.capacity_gb}GB`;
    if (sp.memory_type) result.type = sp.speed_mhz
        ? `${sp.memory_type}-${sp.speed_mhz}` : sp.memory_type;
    // Storage-specific
    if (sp.interface) result.interface = sp.interface;
    // NIC-specific
    if (sp.ports !== undefined) result.ports = sp.ports;
    if (sp.speed_gbe) result.speed = `${sp.speed_gbe} GbE`;
    // GPU-specific
    if (sp.vram_gb !== undefined) result.memory = `${sp.vram_gb}GB`;
    return result;
}

/**
 * Convert API detail response to the legacy components dict:
 *   { cpu: [...], ram: [...], storage: [...], nic: [...], gpu: [] }
 *
 * Both default_components and optional_components are merged.
 */
function systemDetailToComponents(detail) {
    const groups = { cpu: [], ram: [], storage: [], nic: [], gpu: [] };
    const allSc = [
        ...(detail.default_components || []),
        ...(detail.optional_components || []),
    ];
    for (const sc of allSc) {
        if (!sc.component) continue;
        const t = sc.component.type;
        if (groups[t]) {
            groups[t].push(componentApiToLegacy(sc));
        }
    }
    return groups;
}

/**
 * Convert an API system list item (no components) to the legacy catalog
 * product shape used by createProductRow, renderProductSpecs, selectProduct.
 */
function systemApiToProduct(sys) {
    const cs = sys.chassis_spec || {};
    return {
        id: sys.id,
        apiId: sys.id,       // presence of apiId signals "came from API"
        vendor: sys.vendor || '',
        key: sys.slug,
        name: sys.name,
        model: sys.model_number,
        type: sys.type,
        category: sys.category,
        formFactor: cs.form_factor,
        rackUnits: cs.rack_units,
        minPrice: sys.base_price || 0,
        maxPrice: sys.base_price || 0,
        chassis: {
            formFactor: cs.form_factor,
            rackUnits: cs.rack_units,
            basePower: cs.base_power_w,
            maxPower: cs.max_power_w,
            baseTDP: cs.base_tdp_w,
            maxTDP: cs.max_tdp_w,
            socket: cs.socket,
            cpuSockets: cs.cpu_sockets,
            memorySlots: cs.memory_slots,
            price: sys.base_price,
        },
        // Components are empty until lazy-loaded via selectProduct()
        components: {},
    };
}

/**
 * Show an error inside the product browser table body.
 * Replaces whatever is currently in the tbody with an error panel + retry button.
 * @param {string} message - Short human-readable error title
 * @param {string} category - Current category slug (used for retry onclick)
 */
function showBrowserError(message, category) {
    const tbody = document.getElementById('productBrowserTableBody');
    const safeCategory = (category || '').replace(/'/g, '');
    tbody.innerHTML = `
        <tr>
            <td colspan="7">
                <div class="api-error-banner">
                    <span class="error-icon">⚠</span>
                    <div class="error-text">
                        <div class="error-title">${message}</div>
                        <div class="error-detail">Check your network connection or try again shortly.</div>
                    </div>
                    ${safeCategory ? `<button class="btn btn-secondary" onclick="browseCategoryProducts('${safeCategory}')">Retry</button>` : ''}
                </div>
            </td>
        </tr>`;
}

/**
 * Show a persistent error banner at the top of .bom-container.
 * Used for page-load errors (e.g. permalink restore failure).
 * @param {string} message - Short human-readable error title
 */
function showPageError(message) {
    const existing = document.getElementById('bom-api-error');
    if (existing) existing.remove();
    const banner = document.createElement('div');
    banner.id = 'bom-api-error';
    banner.className = 'api-error-banner';
    banner.style.margin = '16px 0';
    banner.innerHTML = `
        <span class="error-icon">⚠</span>
        <div class="error-text">
            <div class="error-title">${message}</div>
            <div class="error-detail">Reload the shared link to try again.</div>
        </div>`;
    const container = document.querySelector('.bom-container');
    container.insertBefore(banner, container.firstChild);
}

// Platform compatibility data (loaded once)
let platformsData = null;

async function loadPlatforms() {
    if (platformsData) return platformsData;
    try {
        const resp = await fetch('/data/hardware/platforms.json');
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        platformsData = await resp.json();
    } catch (e) {
        console.error('Failed to load platforms.json:', e);
        platformsData = { platforms: {} };
    }
    return platformsData;
}

function getPlatform(socketId) {
    return platformsData?.platforms?.[socketId] || null;
}

// BOM State
const bomState = {
    devices: [],
    nextId: 1
};

// Product Browser State
const browserState = {
    currentCategory: '',
    allProducts: [],
    filteredProducts: [],
    currentPage: 1,
    productsPerPage: 25,
    sortBy: 'name-asc',
    filters: {
        search: '',
        vendors: [],
        priceMin: null,
        priceMax: null
    },
    selectedProduct: null
};

// Wizard State
const wizardState = {
    currentProduct: null,
    configuration: {
        chassis: null,
        components: {
            cpu: [],
            ram: [],
            storage: [],
            nic: [],
            gpu: []
        }
    }
};

// ==================== Data Loading Module ====================

function getVendors(category) {
    return CONFIG.categories[category]?.vendors || [];
}

// ==================== BOM State Management ====================

function addDevice(deviceData, quantity = 1) {
    const device = {
        ...deviceData,
        id: bomState.nextId++, // not the catalog id, which is text and shared by equal devices
        quantity: parseInt(quantity) || 1,
        expandedComponents: false
    };

    bomState.devices.push(device);
    renderBOMTable();
    calculateTotals();
    saveBOMToLocalStorage();
}

function updateDeviceQuantity(deviceId, newQuantity) {
    const device = bomState.devices.find(d => d.id === deviceId);
    if (device) {
        device.quantity = parseInt(newQuantity) || 1;
        renderBOMTable();
        calculateTotals();
        saveBOMToLocalStorage();
    }
}

function removeDevice(deviceId) {
    const index = bomState.devices.findIndex(d => d.id === deviceId);
    if (index > -1) {
        if (confirm('Remove this device from the BOM?')) {
            bomState.devices.splice(index, 1);
            renderBOMTable();
            calculateTotals();
            saveBOMToLocalStorage();
        }
    }
}

function updateComponentQuantity(deviceId, componentType, componentId, newQuantity) {
    const device = bomState.devices.find(d => d.id === deviceId);
    if (device && device.components && device.components[componentType]) {
        const component = device.components[componentType].find(c => c.id === componentId);
        if (component) {
            component.quantity = parseInt(newQuantity) || 0;
            renderBOMTable();
            calculateTotals();
            saveBOMToLocalStorage();
        }
    }
}

function saveBOMToLocalStorage() {
    try {
        const saveData = {
            version: 2,
            savedAt: new Date().toISOString(),
            devices: bomState.devices
        };
        localStorage.setItem('bom-assistant-state', JSON.stringify(saveData));
        return true;
    } catch (e) {
        console.error('Failed to save BOM to localStorage:', e);
        return false;
    }
}

function saveBOM() {
    AutoCalc.notice(saveBOMToLocalStorage()
        ? 'BOM saved in this browser.'
        : 'This browser did not allow the BOM to be saved.', afterButtons());
}

function loadBOMFromLocalStorage() {
    try {
        const raw = localStorage.getItem('bom-assistant-state');
        if (!raw) return false;
        const saveData = JSON.parse(raw);
        if (!saveData?.devices?.length) return false;
        bomState.devices = saveData.devices;
        bomState.nextId = Math.max(...saveData.devices.map(d => d.id), 0) + 1;
        renderBOMTable();
        calculateTotals();
        return true;
    } catch (e) {
        console.error('Failed to load BOM from localStorage:', e);
        return false;
    }
}

function toggleComponents(deviceId) {
    const device = bomState.devices.find(d => d.id === deviceId);
    if (device) {
        device.expandedComponents = !device.expandedComponents;
        renderBOMTable();
    }
}

function clearBOM() {
    if (bomState.devices.length > 0 && confirm('Clear all devices from the BOM?')) {
        bomState.devices = [];
        bomState.nextId = 1;
        renderBOMTable();
        calculateTotals();
        saveBOMToLocalStorage();
    }
}

function calculateTotals() {
    let totalPower = 0;
    let totalBTU = 0;
    let totalTDP = 0;
    let totalRackUnits = 0;
    let totalCores = 0;
    let totalMemoryGb = 0;
    let totalWeightKg = 0;

    bomState.devices.forEach(device => {
        const deviceQty = device.quantity || 1;

        if (device.chassis) {
            // Chassis-based device (server, desktop, laptop)
            totalPower += (device.chassis?.basePower || 0) * deviceQty;
            totalTDP += (device.chassis?.baseTDP || 0) * deviceQty;
            totalRackUnits += (device.chassis?.rackUnits || 0) * deviceQty;
            totalWeightKg += (device.chassis?.weight?.kg || 0) * deviceQty;

            if (device.components) {
                ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
                    if (device.components[compType]) {
                        device.components[compType].forEach(comp => {
                            const compQty = (comp.quantity || 0) * deviceQty;
                            totalPower += (comp.power || 0) * compQty;
                            totalTDP += (comp.tdp || comp.power || 0) * compQty;
                            totalWeightKg += (comp.weight?.kg || 0) * compQty;
                            if (compType === 'cpu') {
                                totalCores += (comp.cores || 0) * compQty;
                            }
                            if (compType === 'ram') {
                                totalMemoryGb += (comp.capacityGb || 0) * compQty;
                            }
                        });
                    }
                });
            }
        } else {
            // Flat devices (switches, routers, firewalls, NAS)
            totalPower += (device.power || 0) * deviceQty;
            totalTDP += (device.tdp || device.power || 0) * deviceQty;
            totalRackUnits += (device.rackUnits || 0) * deviceQty;
            totalWeightKg += (device.weight?.kg || 0) * deviceQty;
        }
    });

    // Convert power to BTU
    totalBTU = totalPower * CONFIG.btuConversion;

    // Update UI
    document.getElementById('totalPower').textContent = Math.round(totalPower).toLocaleString();
    document.getElementById('totalBTU').textContent = Math.round(totalBTU).toLocaleString();
    document.getElementById('totalTDP').textContent = Math.round(totalTDP).toLocaleString();
    document.getElementById('totalRackUnits').textContent = totalRackUnits.toLocaleString();
    document.getElementById('totalCores').textContent = totalCores > 0 ? totalCores.toLocaleString() : '—';
    document.getElementById('totalMemory').textContent = totalMemoryGb > 0 ? `${totalMemoryGb.toLocaleString()} GB` : '—';
    document.getElementById('totalWeight').textContent = totalWeightKg > 0 ? `${totalWeightKg.toFixed(1)} kg` : '—';
}

// ==================== Table Rendering Module ====================

function renderBOMTable() {
    const tbody = document.getElementById('bomTableBody');
    tbody.innerHTML = '';

    if (bomState.devices.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="13">
                    <div class="empty-state-icon">📦</div>
                    <p>No devices in BOM yet. Add hardware using the selector above.</p>
                </td>
            </tr>
        `;
        return;
    }

    bomState.devices.forEach(device => {
        if (device.components && (device.components.cpu?.length > 0 || device.components.ram?.length > 0)) {
            renderServerDevice(tbody, device);
        } else {
            renderSimpleDevice(tbody, device);
        }
    });
}

function renderServerDevice(tbody, device) {
    // Calculate component count for rowspan
    let componentCount = 0;
    if (device.expandedComponents && device.components) {
        ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
            if (device.components[compType]) {
                componentCount += device.components[compType].length;
            }
        });
    }

    const rowspan = 1 + (device.expandedComponents ? componentCount : 0);

    // Chassis row
    const chassisRow = document.createElement('tr');
    chassisRow.className = 'chassis-row';
    chassisRow.dataset.deviceId = device.id;

    const chassisBTU = Math.round((device.chassis?.basePower || 0) * CONFIG.btuConversion);

    const deviceQty = device.quantity || 1;
    const chassisPower = (device.chassis?.basePower || 0) * deviceQty;
    const chassisBTU_total = Math.round(chassisPower * CONFIG.btuConversion);
    const chassisTDP = (device.chassis?.baseTDP || 0) * deviceQty;
    const chassisRackUnits = (device.chassis?.rackUnits || 0) * deviceQty;

    chassisRow.innerHTML = `
        <td rowspan="${rowspan}">${escapeHtml(formatCategory(device.category))}</td>
        <td rowspan="${rowspan}">${escapeHtml(device.vendor)}</td>
        <td rowspan="${rowspan}">${escapeHtml(device.chassis?.model || device.name)}</td>
        <td>Chassis</td>
        <td rowspan="${rowspan}">
            <input type="number" class="component-qty-input"
                   value="${deviceQty}"
                   min="1"
                   onchange="updateDeviceQuantity(${device.id}, this.value)">
        </td>
        <td>${chassisPower}</td>
        <td>${chassisBTU_total}</td>
        <td>${chassisTDP}</td>
        <td>${chassisRackUnits}</td>
        <td rowspan="${rowspan}">${getDeviceTotalCores(device) * (device.quantity || 1) > 0 ? (getDeviceTotalCores(device) * (device.quantity || 1)).toLocaleString() : '-'}</td>
        <td rowspan="${rowspan}">${getDeviceTotalMemoryGb(device) * (device.quantity || 1) > 0 ? (getDeviceTotalMemoryGb(device) * (device.quantity || 1)).toLocaleString() + ' GB' : '-'}</td>
        <td rowspan="${rowspan}">${((device.chassis?.weight?.kg || 0) + getDeviceComponentsWeightKg(device)) * (device.quantity || 1) > 0 ? (((device.chassis?.weight?.kg || 0) + getDeviceComponentsWeightKg(device)) * (device.quantity || 1)).toFixed(1) + ' kg' : '-'}</td>
        <td rowspan="${rowspan}" class="no-print">
            <button class="btn-expand" onclick="toggleComponents(${device.id})">${device.expandedComponents ? '−' : '+'}</button>
            <button class="btn-danger" onclick="removeDevice(${device.id})">Delete</button>
        </td>
    `;
    tbody.appendChild(chassisRow);

    // Component rows (if expanded)
    if (device.expandedComponents && device.components) {
        ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
            if (device.components[compType]) {
                device.components[compType].forEach(comp => {
                    const compRow = document.createElement('tr');
                    compRow.className = 'component-row';

                    const compPower = (comp.power || 0) * comp.quantity * deviceQty;
                    const compBTU = Math.round(compPower * CONFIG.btuConversion);
                    const compTDP = (comp.tdp || comp.power || 0) * comp.quantity * deviceQty;

                    compRow.innerHTML = `
                        <td>${compType.toUpperCase()}: ${escapeHtml(comp.name)}</td>
                        <td>
                            <input type="number" class="component-qty-input"
                                   value="${comp.quantity}"
                                   min="0"
                                   max="${comp.maxQuantity}"
                                   onchange="updateComponentQuantity(${device.id}, '${compType}', '${comp.id}', this.value)">
                        </td>
                        <td>${compPower}</td>
                        <td>${compBTU}</td>
                        <td>${compTDP}</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    `;
                    tbody.appendChild(compRow);
                });
            }
        });
    }
}

function getDeviceComponentsWeightKg(device) {
    if (!device.components) return 0;
    let w = 0;
    ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(t => {
        (device.components[t] || []).forEach(c => {
            w += (c.weight?.kg || 0) * (c.quantity || 0);
        });
    });
    return w;
}

function getDeviceTotalCores(device) {
    if (!device.components?.cpu) return 0;
    return device.components.cpu.reduce((sum, c) => sum + (c.cores || 0) * (c.quantity || 0), 0);
}

function getDeviceTotalMemoryGb(device) {
    if (!device.components?.ram) return 0;
    return device.components.ram.reduce((sum, r) => sum + (r.capacityGb || 0) * (r.quantity || 0), 0);
}

function renderSimpleDevice(tbody, device) {
    const row = document.createElement('tr');
    row.dataset.deviceId = device.id;

    const deviceQty = device.quantity || 1;
    const power = (device.power || 0) * deviceQty;
    const btu = Math.round(power * CONFIG.btuConversion);
    const tdp = (device.tdp || device.power || 0) * deviceQty;
    const rackUnits = (device.rackUnits || 0) * deviceQty;

    row.innerHTML = `
        <td>${escapeHtml(formatCategory(device.category))}</td>
        <td>${escapeHtml(device.vendor)}</td>
        <td>${escapeHtml(device.model || device.name)}</td>
        <td>-</td>
        <td>
            <input type="number" class="component-qty-input"
                   value="${deviceQty}"
                   min="1"
                   onchange="updateDeviceQuantity(${device.id}, this.value)">
        </td>
        <td>${power}</td>
        <td>${btu}</td>
        <td>${tdp}</td>
        <td>${rackUnits}</td>
        <td>-</td>
        <td>-</td>
        <td>${((device.weight?.kg || 0) * (device.quantity || 1)).toFixed(1)}</td>
        <td class="no-print">
            <button class="btn-danger" onclick="removeDevice(${device.id})">Delete</button>
        </td>
    `;
    tbody.appendChild(row);
}

// ==================== CSV Export/Import Module ====================

function exportToCSV() {
    if (bomState.devices.length === 0) {
        AutoCalc.notice('No devices in BOM to export.', afterButtons());
        return;
    }

    const headers = ['Category', 'Vendor', 'Make', 'Model', 'Component', 'Device Qty', 'Component Qty', 'Power(W)', 'BTU', 'TDP', 'Rack Units', 'Datasheet URL', 'Part Number'];
    const rows = [];

    bomState.devices.forEach(device => {
        const deviceQty = device.quantity || 1;

        if (device.type === 'server') {
            // Chassis row
            const chassisPower = (device.chassis?.basePower || 0) * deviceQty;
            const chassisBTU = Math.round(chassisPower * CONFIG.btuConversion);
            const chassisTDP = (device.chassis?.baseTDP || 0) * deviceQty;
            const chassisRackUnits = (device.chassis?.rackUnits || 0) * deviceQty;

            rows.push([
                device.category,
                device.vendor,
                device.chassis?.model || '',
                device.chassis?.model || '',
                'Chassis',
                deviceQty,
                1,
                chassisPower,
                chassisBTU,
                chassisTDP,
                chassisRackUnits,
                device.chassis?.datasheet || '',
                device.partNumber || ''
            ]);

            // Component rows
            if (device.components) {
                ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
                    if (device.components[compType]) {
                        device.components[compType].forEach(comp => {
                            if (comp.quantity > 0) {
                                const compPower = (comp.power || 0) * comp.quantity * deviceQty;
                                const compBTU = Math.round(compPower * CONFIG.btuConversion);
                                const compTDP = (comp.tdp || comp.power || 0) * comp.quantity * deviceQty;

                                rows.push([
                                    device.category,
                                    device.vendor,
                                    device.chassis?.model || '',
                                    device.chassis?.model || '',
                                    `${compType}: ${comp.name}`,
                                    deviceQty,
                                    comp.quantity,
                                    compPower,
                                    compBTU,
                                    compTDP,
                                    0,
                                    '',
                                    comp.partNumber || ''
                                ]);
                            }
                        });
                    }
                });
            }
        } else {
            // Simple device
            const power = (device.power || 0) * deviceQty;
            const btu = Math.round(power * CONFIG.btuConversion);
            const tdp = (device.tdp || device.power || 0) * deviceQty;
            const rackUnits = (device.rackUnits || 0) * deviceQty;

            rows.push([
                device.category,
                device.vendor,
                device.model || device.name,
                device.model || device.name,
                '',
                deviceQty,
                1,
                power,
                btu,
                tdp,
                rackUnits,
                device.datasheet || '',
                device.partNumber || ''
            ]);
        }
    });

    // Build CSV
    const csv = [headers, ...rows].map(row =>
        row.map(cell => {
            // Escape CSV values
            const str = String(cell);
            if (str.includes(',') || str.includes('"') || str.includes('\n')) {
                return '"' + str.replace(/"/g, '""') + '"';
            }
            return str;
        }).join(',')
    ).join('\n');

    // Download
    downloadCSV(csv, 'bom-export.csv');
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/** Split CSV text into rows of cells, honouring quoted cells. */
function parseCsv(text) {
    const rows = [[]];
    let cell = '';
    let quoted = false;
    const endCell = () => { rows[rows.length - 1].push(cell.trim()); cell = ''; };
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (quoted) {
            if (ch !== '"') cell += ch;
            else if (text[i + 1] === '"') { cell += '"'; i++; }
            else quoted = false;
        } else if (ch === '"') quoted = true;
        else if (ch === ',') endCell();
        else if (ch === '\n') { endCell(); rows.push([]); }
        else if (ch !== '\r' && ch !== '\uFEFF') cell += ch;
    }
    endCell();
    return rows.filter(row => row.some(Boolean));
}

/**
 * Read devices from a CSV. A file exported by this tool lists the total power of all units and
 * one row per component, so those are turned back into one device with its power per unit.
 */
function devicesFromCsv(text) {
    const [header = [], ...rows] = parseCsv(text);
    const names = header.map(h => h.toLowerCase());
    const column = (...words) => names.findIndex(h => words.some(w => h.includes(w)));
    const at = {
        name: column('model', 'name'), vendor: column('vendor'), category: column('category'),
        quantity: column('qty', 'quantity'), power: column('power'), weight: column('weight'), rack: column('rack')
    };
    const component = names.indexOf('component');
    const ownExport = component >= 0 && names.includes('device qty');
    const devices = [];
    rows.forEach(cells => {
        const number = key => parseFloat(cells[at[key]]) || 0;
        const name = cells[at.name];
        if (!name) return;
        const quantity = Math.max(1, Math.round(number('quantity')) || 1);
        const units = ownExport ? quantity : 1;
        const last = devices[devices.length - 1];
        if (ownExport && last && cells[component] && cells[component] !== 'Chassis') {
            last.power += number('power') / units;
            return;
        }
        devices.push({
            type: 'imported',
            category: cells[at.category] || 'imported',
            vendor: cells[at.vendor] || 'Unknown',
            name, model: name, quantity,
            power: number('power') / units,
            weight: { kg: number('weight') },
            rackUnits: Math.round(number('rack') / units)
        });
    });
    return devices;
}

// ==================== Product Browser Module ====================

async function browseCategoryProducts(category) {
    browserState.currentCategory = category;
    browserState.currentPage = 1;

    document.getElementById('browserModalTitle').textContent = `Browse ${formatCategory(category)}`;
    document.getElementById('productBrowserModal').classList.add('active');
    document.getElementById('productBrowserTableBody').innerHTML =
        '<tr><td colspan="7" style="text-align:center;padding:40px;">Loading products...</td></tr>';

    try {
        await loadCatalog(category);
    } catch (e) {
        console.error('loadCatalog failed:', e);
        showBrowserError('Hardware catalog is currently unavailable.', category);
        return;
    }

    initializeVendorFilters();
    filterAndRenderProducts();
}

async function fetchJson(url) {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
    return resp.json();
}

/**
 * Load a category from the JSON files published with the site. catalog.json lists
 * every product; <vendor>.json holds the full specs and components.
 */
async function loadStaticCatalog(category) {
    const base = `/data/hardware/${category}/`;
    const [catalog, ...vendorFiles] = await Promise.all(
        ['catalog', ...getVendors(category)].map(name => fetchJson(`${base}${name}.json`)));
    const details = Object.assign({}, ...vendorFiles.map(file => file.products));
    return catalog.products.map(p => mergeProduct(p, details[p.key]));
}

function mergeProduct(listed, detail) {
    const product = { ...listed, ...detail };
    (product.components?.ram || []).forEach(ram => {
        ram.capacityGb = ram.capacityGb || parseInt(ram.capacity) || 0;
    });
    return product;
}

async function loadCatalog(category) {
    const cacheKey = `catalog:${category}`;
    if (CONFIG.cacheEnabled && dataCache.has(cacheKey)) {
        browserState.allProducts = dataCache.get(cacheKey);
        return;
    }
    let products;
    if (CONFIG.apiBase) {
        const data = await bomApi.get('/systems', { category, limit: 200 });
        if (!data) {
            throw new Error(`Catalog unavailable for "${category}"`);
        }
        products = (data.systems || []).map(systemApiToProduct);
    } else {
        products = await loadStaticCatalog(category);
    }
    browserState.allProducts = products;
    if (CONFIG.cacheEnabled) {
        dataCache.set(cacheKey, products);
        setTimeout(() => dataCache.delete(cacheKey), CONFIG.cacheTTL);
    }
}

function initializeVendorFilters() {
    const vendors = [...new Set(browserState.allProducts.map(p => p.vendor))].sort();
    const checkboxContainer = document.getElementById('vendorCheckboxes');
    checkboxContainer.innerHTML = '';

    vendors.forEach(vendor => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = vendor;
        checkbox.checked = true;
        checkbox.onchange = filterAndRenderProducts;

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(vendor));
        checkboxContainer.appendChild(label);
    });
}

function filterAndRenderProducts() {
    // Get filter values
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const priceMin = parseFloat(document.getElementById('priceMin').value) || null;
    const priceMax = parseFloat(document.getElementById('priceMax').value) || null;
    const sortBy = document.getElementById('sortSelect').value;

    // Get selected vendors
    const vendorCheckboxes = document.querySelectorAll('#vendorCheckboxes input[type="checkbox"]');
    const selectedVendors = Array.from(vendorCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    // Filter products
    browserState.filteredProducts = browserState.allProducts.filter(product => {
        // Search filter
        if (searchTerm) {
            const searchableText = `${product.name} ${product.vendor} ${product.model || ''} ${product.partNumber || ''}`.toLowerCase();
            if (!searchableText.includes(searchTerm)) return false;
        }

        // Vendor filter
        if (selectedVendors.length > 0 && !selectedVendors.includes(product.vendor)) {
            return false;
        }

        // Price filter
        if ((priceMin !== null || priceMax !== null) && !product.minPrice) return false; // no price yet
        if (priceMin !== null && product.minPrice < priceMin) return false;
        if (priceMax !== null && product.minPrice > priceMax) return false;

        return true;
    });

    // Sort products
    sortProducts(sortBy);

    // Reset to page 1
    browserState.currentPage = 1;

    // Render
    renderProductTable();
    renderPagination();
}

function sortProducts(sortBy) {
    const [field, direction] = sortBy.split('-');

    browserState.filteredProducts.sort((a, b) => {
        let aVal, bVal;

        switch(field) {
            case 'name':
                aVal = (a.name || '').toLowerCase();
                bVal = (b.name || '').toLowerCase();
                break;
            case 'vendor':
                aVal = (a.vendor || '').toLowerCase();
                bVal = (b.vendor || '').toLowerCase();
                break;
            case 'price':
                if (!a.minPrice !== !b.minPrice) return a.minPrice ? -1 : 1; // no price yet: always last
                aVal = a.minPrice || 0;
                bVal = b.minPrice || 0;
                break;
            case 'power':
                aVal = a.power || (a.chassis && a.chassis.basePower) || 0;
                bVal = b.power || (b.chassis && b.chassis.basePower) || 0;
                break;
            case 'formFactor':
                aVal = (a.formFactor || (a.chassis && a.chassis.formFactor) || '').toLowerCase();
                bVal = (b.formFactor || (b.chassis && b.chassis.formFactor) || '').toLowerCase();
                break;
            case 'rackUnits':
                aVal = a.rackUnits || (a.chassis && a.chassis.rackUnits) || 0;
                bVal = b.rackUnits || (b.chassis && b.chassis.rackUnits) || 0;
                break;
            default:
                return 0;
        }

        if (direction === 'asc') {
            return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        } else {
            return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
        }
    });
}

function renderProductTable() {
    const tbody = document.getElementById('productBrowserTableBody');
    tbody.innerHTML = '';

    if (browserState.filteredProducts.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7">
                    <div class="empty-products">
                        <div class="empty-products-icon">🔍</div>
                        <p>No products found matching your filters.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    // Calculate pagination
    const start = (browserState.currentPage - 1) * browserState.productsPerPage;
    const end = start + browserState.productsPerPage;
    const pageProducts = browserState.filteredProducts.slice(start, end);

    // Render each product
    pageProducts.forEach(product => {
        const row = createProductRow(product);
        tbody.appendChild(row);
    });
}

function createProductRow(product) {
    const row = document.createElement('tr');

    const formFactor = product.formFactor || (product.chassis && product.chassis.formFactor) || '-';
    const power = product.power || (product.chassis && product.chassis.basePower) || '-';
    const rackUnits = product.rackUnits || (product.chassis && product.chassis.rackUnits) || '-';
    const price = product.minPrice || (product.price) || (product.chassis && product.chassis.price) || 0;

    row.innerHTML = `
        <td>
            <div class="product-name">${escapeHtml(product.name)}</div>
            ${product.model ? `<div class="product-vendor">Model: ${escapeHtml(product.model)}</div>` : ''}
        </td>
        <td>${escapeHtml(product.vendor)}</td>
        <td>${escapeHtml(formFactor)}</td>
        <td>${power === '-' ? '-' : power + 'W'}</td>
        <td>${rackUnits === '-' ? '-' : rackUnits + 'U'}</td>
        <td><span class="price-badge">${price ? '$' + price.toLocaleString() : '-'}</span></td>
        <td>
            <button class="btn-select" onclick='selectProduct(${JSON.stringify(product).replace(/'/g, "&#39;")})'>
                Select
            </button>
            <button class="btn-details" onclick='showProductDetails(${JSON.stringify(product).replace(/'/g, "&#39;")})'>
                Details
            </button>
        </td>
    `;

    return row;
}

function renderPagination() {
    const pagination = document.getElementById('browserPagination');
    pagination.innerHTML = '';

    const totalProducts = browserState.filteredProducts.length;
    const totalPages = Math.ceil(totalProducts / browserState.productsPerPage);

    if (totalPages <= 1) return;

    const currentPage = browserState.currentPage;

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '« Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            browserState.currentPage--;
            renderProductTable();
            renderPagination();
        }
    };
    pagination.appendChild(prevBtn);

    // Page numbers
    const maxButtons = 7;
    let startPage = Math.max(1, currentPage - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);

    if (endPage - startPage < maxButtons - 1) {
        startPage = Math.max(1, endPage - maxButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'page-btn' + (i === currentPage ? ' active' : '');
        pageBtn.textContent = i;
        pageBtn.onclick = () => {
            browserState.currentPage = i;
            renderProductTable();
            renderPagination();
        };
        pagination.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Next »';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            browserState.currentPage++;
            renderProductTable();
            renderPagination();
        }
    };
    pagination.appendChild(nextBtn);

    // Info
    const info = document.createElement('span');
    info.className = 'page-info';
    const start = (currentPage - 1) * browserState.productsPerPage + 1;
    const end = Math.min(currentPage * browserState.productsPerPage, totalProducts);
    info.textContent = `Showing ${start}-${end} of ${totalProducts}`;
    pagination.appendChild(info);
}

async function selectProduct(product) {
    if (product.apiId) {
        const detail = await bomApi.get(`/systems/${product.apiId}`);
        if (!detail) {
            console.error('selectProduct: could not load system detail for', product.apiId);
            showBrowserError('Product details are currently unavailable.', browserState.currentCategory);
            return;
        }
        product.components = systemDetailToComponents(detail);
    }

    if (product.components && (product.components.cpu?.length > 0 || product.components.ram?.length > 0)) {
        openServerConfigWizard(product);
    } else {
        closeProductBrowser();
        addDevice({
            category: browserState.currentCategory,
            vendor: product.vendor,
            ...product
        });
    }
}

async function showProductDetails(product) {
    await loadPlatforms();
    browserState.selectedProduct = product;

    // Update modal title
    document.getElementById('detailsModalTitle').textContent = product.name;

    // Render specs
    renderProductSpecs(product);

    // Render pricing
    renderProductPricing(product);

    // Show details modal
    document.getElementById('productDetailsModal').classList.add('active');
}

function renderProductSpecs(product) {
    const tbody = document.getElementById('productSpecsTable').querySelector('tbody');
    tbody.innerHTML = '';

    const specs = [];

    specs.push(['Vendor', product.vendor]);
    specs.push(['Category', formatCategory(browserState.currentCategory)]);
    if (product.model) specs.push(['Model', product.model]);
    if (product.partNumber) specs.push(['Part Number', product.partNumber]);

    if (product.chassis) {
        const socket = product.chassis.socket;
        const platform = socket ? getPlatform(socket) : null;
        specs.push(['Form Factor', product.chassis.formFactor || '-']);
        specs.push(['Rack Units', (product.chassis.rackUnits || '-') + (product.chassis.rackUnits ? 'U' : '')]);
        if (socket) specs.push(['CPU Socket', platform ? `${socket} — ${platform.name}` : socket]);
        if (product.chassis.cpuSockets) specs.push(['CPU Sockets', product.chassis.cpuSockets]);
        if (product.chassis.memorySlots) specs.push(['Memory Slots', product.chassis.memorySlots]);
        if (platform) specs.push(['Memory Type', platform.memoryType + (platform.eccRequired ? ' ECC' : '')]);
        if (product.chassis.driveBays?.description) specs.push(['Drive Bays', product.chassis.driveBays.description]);
        if (product.chassis.pcieDescription) specs.push(['PCIe Slots', product.chassis.pcieDescription]);
        if (product.chassis.psuConfig) specs.push(['Power Supplies', product.chassis.psuConfig]);
        if (product.chassis.powerBasis) specs.push(['Base Power', `${product.chassis.basePower}W (${product.chassis.powerBasis})`]);
        if (product.chassis.maxPower) specs.push(['Largest Power Supply', product.chassis.maxPower + 'W']);
        if (product.chassis.weight?.kg) specs.push(['Weight', `${product.chassis.weight.kg} kg (${product.chassis.weight.lbs} lbs)`]);
    } else {
        // Network device (switch, router, firewall, etc.)
        if (product.formFactor) specs.push(['Form Factor', product.formFactor]);
        if (product.rackUnits) specs.push(['Rack Units', product.rackUnits + 'U']);
        if (product.asic) specs.push(['ASIC', product.asic]);
        if (product.cpu) specs.push(['CPU', product.cpu]);
        if (product.memory) specs.push(['Memory', product.memory]);
        if (product.storage) specs.push(['Storage', product.storage]);
        if (product.switchingCapacity) specs.push(['Switching Capacity', product.switchingCapacity]);
        if (product.forwardingRate) specs.push(['Forwarding Rate', product.forwardingRate]);
        if (product.totalPorts) specs.push(['Total Ports', product.totalPorts]);
        if (product.portGroups && product.portGroups.length > 0) {
            product.portGroups.forEach((pg, i) => {
                const poeNote = pg.poe ? ` (${pg.poeType || 'PoE'}, ${pg.poeBudgetW || ''}W budget)` : '';
                specs.push([`Port Group ${i + 1}`, pg.label + poeNote]);
            });
        } else if (product.ports) {
            if (product.ports.ethernet) specs.push(['Ethernet Ports', product.ports.ethernet]);
            if (product.ports.speed) specs.push(['Port Speed', product.ports.speed]);
            if (product.ports.poe) specs.push(['PoE Support', product.ports.poe]);
        }
        if (product.weight?.kg) specs.push(['Weight', `${product.weight.kg} kg (${product.weight.lbs} lbs)`]);
        if (product.throughput) specs.push(['Throughput', product.throughput]);
        if (product.ipsec) specs.push(['IPsec VPN', product.ipsec]);
        if (product.maxSessions) specs.push(['Max Sessions', product.maxSessions.toLocaleString()]);
        if (product.maxAccessPoints) specs.push(['Max Access Points', product.maxAccessPoints.toLocaleString()]);
        if (product.maxClients) specs.push(['Max Clients', product.maxClients.toLocaleString()]);
        if (product.power) specs.push(['Power', product.power + 'W' + (product.powerBasis ? ` (${product.powerBasis})` : '')]);
        if (product.tdp) specs.push(['TDP', product.tdp + 'W']);
        if (product.driveBays) specs.push(['Drive Bays', `${product.driveBays}x ${product.driveBayType || 'SATA'}`]);
        if (product.maxRawCapacityTb) specs.push(['Max Raw Capacity', `${product.maxRawCapacityTb} TB`]);
        if (product.usableCapacity) specs.push(['Usable Capacity', product.usableCapacity]);
        if (product.networkPorts) specs.push(['Network Ports', product.networkPorts]);
    }

    specs.forEach(([label, value]) => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${escapeHtml(label)}</td><td>${escapeHtml(String(value))}</td>`;
        tbody.appendChild(row);
    });
}

function renderProductPricing(product) {
    const panel = document.getElementById('productPricingPanel');
    panel.innerHTML = '';

    let prices = [];

    if (product.pricing && Array.isArray(product.pricing)) {
        prices = product.pricing;
    } else {
        const price = product.price || (product.chassis && product.chassis.price) || 0;
        const affUrls = product.affiliateUrls || product.chassis?.affiliateUrls || {};
        const priceDate = product.priceDate || product.chassis?.priceDate || null;
        prices = [{
            vendor: product.vendor,
            price: price,
            priceDate: priceDate,
            stock: 'Check current availability',
            url: affUrls.amazon || affUrls.newegg || product.datasheet || product.chassis?.datasheet || null,
            urlLabel: affUrls.amazon ? 'View on Amazon' : affUrls.newegg ? 'View on Newegg' : 'View Datasheet'
        }];
    }

    const minPrice = Math.min(...prices.map(p => p.price).filter(p => p > 0));

    prices.forEach(priceInfo => {
        const isBest = priceInfo.price === minPrice && prices.length > 1;
        const priceLabel = priceInfo.price > 0
            ? `$${priceInfo.price.toLocaleString()}${priceInfo.priceDate ? ` <small style="opacity:0.7">as of ${escapeHtml(priceInfo.priceDate)}</small>` : ''}`
            : 'Contact for pricing';

        const priceDiv = document.createElement('div');
        priceDiv.className = 'vendor-price-item' + (isBest ? ' best-price' : '');
        priceDiv.innerHTML = `
            <div class="vendor-name">
                ${escapeHtml(priceInfo.vendor)}
                ${isBest ? '<span class="best-price-badge">BEST PRICE</span>' : ''}
            </div>
            <div class="vendor-price">${priceLabel}</div>
            <div class="vendor-stock">${escapeHtml(priceInfo.stock || 'Check availability')}</div>
            ${priceInfo.url ? `<a href="${escapeHtml(priceInfo.url)}" target="_blank" rel="noopener" style="font-size:0.85em;color:#667eea;">${escapeHtml(priceInfo.urlLabel || 'View Product')} »</a>` : ''}
        `;
        panel.appendChild(priceDiv);
    });
}

function addSelectedProductToBOM() {
    if (!browserState.selectedProduct) return;

    const product = browserState.selectedProduct;

    // Check if this is a server that needs configuration
    if (product.components && (product.components.cpu?.length > 0 || product.components.ram?.length > 0)) {
        // Close details modal and open configuration wizard
        closeProductDetails();
        openServerConfigWizard(product);
    } else {
        // Add to BOM directly for non-server products
        addDevice({
            category: browserState.currentCategory,
            vendor: product.vendor,
            ...product
        });

        // Close modals
        closeProductDetails();
        closeProductBrowser();
    }
}

function closeProductBrowser() {
    document.getElementById('productBrowserModal').classList.remove('active');
}

function closeProductDetails() {
    document.getElementById('productDetailsModal').classList.remove('active');
}

function clearFilters() {
    document.getElementById('productSearch').value = '';
    document.getElementById('priceMin').value = '';
    document.getElementById('priceMax').value = '';
    document.getElementById('sortSelect').value = 'name-asc';

    // Check all vendor checkboxes
    document.querySelectorAll('#vendorCheckboxes input[type="checkbox"]').forEach(cb => {
        cb.checked = true;
    });

    filterAndRenderProducts();
}

// ==================== Server Configuration Wizard Module ====================

async function openServerConfigWizard(product) {
    await loadPlatforms();

    // Store the product
    wizardState.currentProduct = product;

    // Initialize configuration with chassis
    wizardState.configuration.chassis = {
        ...product.chassis,
        vendor: product.vendor,
        name: product.name
    };

    // Deep copy components and initialize selected state
    wizardState.configuration.components = {
        cpu: product.components?.cpu ? JSON.parse(JSON.stringify(product.components.cpu)) : [],
        ram: product.components?.ram ? JSON.parse(JSON.stringify(product.components.ram)) : [],
        storage: product.components?.storage ? JSON.parse(JSON.stringify(product.components.storage)) : [],
        nic: product.components?.nic ? JSON.parse(JSON.stringify(product.components.nic)) : [],
        gpu: product.components?.gpu ? JSON.parse(JSON.stringify(product.components.gpu)) : []
    };

    // Update wizard title
    document.getElementById('wizardTitle').textContent = `Configure ${product.name}`;
    const deviceTypeLabel = product.type === 'laptop' ? 'laptop'
        : product.type === 'desktop' ? 'desktop'
        : product.chassis?.formFactor || 'server';
    document.getElementById('wizardSubtitle').textContent = `Customize components for your ${deviceTypeLabel}`;

    // Render component sections
    renderComponentSections();

    // Update summary
    updateWizardSummary();

    // Close browser modal and show wizard
    closeProductBrowser();
    document.getElementById('serverConfigWizard').classList.add('active');
}

function closeServerConfigWizard() {
    document.getElementById('serverConfigWizard').classList.remove('active');

    // Reset wizard state
    wizardState.currentProduct = null;
    wizardState.configuration = {
        chassis: null,
        components: {
            cpu: [],
            ram: [],
            storage: [],
            nic: [],
            gpu: []
        }
    };
}

function parsePcieWidth(widthStr) {
    if (!widthStr) return 0;
    const m = String(widthStr).match(/x(\d+)/i);
    return m ? parseInt(m[1]) : 0;
}

function getCompatibilityWarning(chassis, componentType, component) {
    const socket = chassis?.socket;
    if (!socket) return null;

    const platform = getPlatform(socket);
    if (!platform) return null;

    if (componentType === 'cpu') {
        if (component.socket && component.socket !== socket) {
            return `Incompatible: CPU requires ${component.socket}, chassis uses ${socket}`;
        }
    }

    if (componentType === 'ram') {
        const memType = component.memoryType;
        if (memType && platform.memoryType && !platform.memoryType.includes(memType)) {
            return `Incompatible: chassis platform requires ${platform.memoryType}, this DIMM is ${memType}`;
        }
    }

    if (componentType === 'gpu' || componentType === 'nic') {
        const slots = chassis?.pcieSlots;
        // If chassis explicitly has no slots, block expansion cards
        if (Array.isArray(slots) && slots.length === 0) {
            return `No PCIe expansion slots on this chassis`;
        }
        // If chassis has slot data, check card fits
        if (Array.isArray(slots) && slots.length > 0 && component.pcieWidth) {
            const cardWidth = parsePcieWidth(component.pcieWidth);
            const bestSlot = slots.reduce((best, slot) => {
                const slotWidth = parsePcieWidth(slot.width);
                // Card must fit physically (card width ≤ slot width)
                if (cardWidth <= slotWidth) {
                    return (!best || slotWidth > parsePcieWidth(best.width)) ? slot : best;
                }
                return best;
            }, null);
            if (!bestSlot) {
                return `No compatible PCIe slot: card needs ${component.pcieWidth}, chassis has ${slots.map(s => s.width).join(', ')}`;
            }
            if (component.pcieGen && bestSlot.gen && component.pcieGen > bestSlot.gen) {
                return `Warning: ${component.name} is PCIe Gen${component.pcieGen} but best available slot is Gen${bestSlot.gen} — will run at reduced bandwidth`;
            }
        }
    }

    return null;
}

function renderComponentSections() {
    const container = document.getElementById('componentSections');
    container.innerHTML = '';

    const componentTypes = [
        { key: 'cpu', label: 'Processors (CPU)', icon: '🔷', required: true },
        { key: 'ram', label: 'Memory (RAM)', icon: '💾', required: true },
        { key: 'storage', label: 'Storage Drives', icon: '💿', required: false },
        { key: 'nic', label: 'Network Cards', icon: '🌐', required: false },
        { key: 'gpu', label: 'Graphics Cards (GPU)', icon: '🎮', required: false }
    ];

    componentTypes.forEach(type => {
        const components = wizardState.configuration.components[type.key];
        if (!components || components.length === 0) return;

        const section = createComponentSection(type, components);
        container.appendChild(section);
    });
}

function createComponentSection(type, components) {
    const section = document.createElement('div');
    section.className = 'component-section';

    // Count selected components
    const selectedCount = components.reduce((sum, c) => sum + (c.quantity || 0), 0);
    const totalAvailable = components.length;

    // Header
    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `
        <span>${type.icon} ${type.label}${type.required ? ' <span style="color: #ffeb3b;">*</span>' : ''}</span>
        <span class="badge">${selectedCount} selected</span>
    `;
    section.appendChild(header);

    // Options container
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'component-options';

    components.forEach((component, index) => {
        const option = createComponentOption(type.key, component, index);
        optionsContainer.appendChild(option);
    });

    section.appendChild(optionsContainer);

    return section;
}

function createComponentOption(componentType, component, index) {
    const option = document.createElement('div');
    option.className = 'component-option';
    if (component.quantity > 0) {
        option.classList.add('selected');
    }

    const uniqueId = `${componentType}-${component.id || index}`;

    // Build specs display
    const specs = [];
    if (component.cores) specs.push(`${component.cores} cores`);
    if (component.threads) specs.push(`${component.threads} threads`);
    if (component.baseFreq) specs.push(component.baseFreq);
    if (component.capacity) specs.push(component.capacity);
    if (component.type) specs.push(component.type);
    if (component.interface) specs.push(component.interface);
    if (component.speed) specs.push(component.speed);
    if (component.power) specs.push(`${component.power}W`);

    const specsHtml = specs.map(s => `<span class="spec-item">${escapeHtml(s)}</span>`).join('');

    // Calculate price
    const unitPrice = component.price || 0;
    const subtotal = unitPrice * (component.quantity || 0);

    const warning = getCompatibilityWarning(
        wizardState.configuration?.chassis,
        componentType,
        component
    );

    const warningHtml = warning
        ? `<div style="color:#c62828;font-size:0.85em;margin-top:4px;">⚠ ${escapeHtml(warning)}</div>`
        : '';

    const isIncompatible = warning !== null && !warning.startsWith('Warning:'); // a slower slot still works

    option.innerHTML = `
        <input type="checkbox" class="component-checkbox"
               id="check-${uniqueId}"
               ${component.quantity > 0 ? 'checked' : ''}
               ${isIncompatible ? 'disabled' : ''}
               onchange="toggleComponent('${componentType}', ${index})">
        <div class="component-info">
            <div class="component-name">${escapeHtml(component.name)}</div>
            <div class="component-specs">${specsHtml}</div>
            ${warningHtml}
        </div>
        <div class="component-controls">
            <div class="component-price">${unitPrice ? '$' + unitPrice.toLocaleString() : '-'}</div>
            <div class="qty-control">
                <button class="qty-btn" onclick="decrementComponent('${componentType}', ${index})" ${component.quantity <= 0 ? 'disabled' : ''}>-</button>
                <input type="number" class="qty-input"
                       id="qty-${uniqueId}"
                       value="${component.quantity || 0}"
                       min="0"
                       max="${component.maxQuantity || 99}"
                       onchange="updateComponentQty('${componentType}', ${index}, this.value)">
                <button class="qty-btn" onclick="incrementComponent('${componentType}', ${index})" ${component.quantity >= (component.maxQuantity || 99) ? 'disabled' : ''}>+</button>
            </div>
            ${subtotal > 0 ? `<div class="component-subtotal">Subtotal: $${subtotal.toLocaleString()}</div>` : ''}
        </div>
    `;

    if (isIncompatible) {
        option.style.opacity = '0.4';
        option.style.pointerEvents = 'none';
    }

    return option;
}

function toggleComponent(componentType, index) {
    const component = wizardState.configuration.components[componentType][index];
    if (!component) return;

    if (component.quantity > 0) {
        // Unselect - set to 0
        component.quantity = 0;
    } else {
        // Select - set to 1 or default
        component.quantity = 1;
    }

    renderComponentSections();
    updateWizardSummary();
}

function incrementComponent(componentType, index) {
    const component = wizardState.configuration.components[componentType][index];
    if (!component) return;

    const maxQty = component.maxQuantity || 99;
    if (component.quantity < maxQty) {
        component.quantity = (component.quantity || 0) + 1;
        renderComponentSections();
        updateWizardSummary();
    }
}

function decrementComponent(componentType, index) {
    const component = wizardState.configuration.components[componentType][index];
    if (!component) return;

    if (component.quantity > 0) {
        component.quantity--;
        renderComponentSections();
        updateWizardSummary();
    }
}

function updateComponentQty(componentType, index, newQty) {
    const component = wizardState.configuration.components[componentType][index];
    if (!component) return;

    const qty = parseInt(newQty) || 0;
    const maxQty = component.maxQuantity || 99;
    component.quantity = Math.min(Math.max(0, qty), maxQty);

    renderComponentSections();
    updateWizardSummary();
}

function updateWizardSummary() {
    const chassis = wizardState.configuration.chassis;
    const components = wizardState.configuration.components;

    // Update chassis name
    document.getElementById('summaryChassis').textContent = chassis?.model || '-';

    // Calculate totals
    let totalPower = chassis?.basePower || 0;
    let totalTDP = chassis?.baseTDP || 0;
    let totalPrice = chassis?.price || 0;
    let hasUnpriced = !chassis?.price;

    // Add component values
    ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
        if (components[compType]) {
            components[compType].forEach(comp => {
                const qty = comp.quantity || 0;
                totalPower += (comp.power || 0) * qty;
                totalTDP += (comp.tdp || comp.power || 0) * qty;
                totalPrice += (comp.price || 0) * qty;
                if (qty > 0 && !comp.price) hasUnpriced = true;
            });
        }
    });

    const totalBTU = totalPower * CONFIG.btuConversion;

    // Update UI
    document.getElementById('summaryPower').textContent = `${Math.round(totalPower).toLocaleString()} W`;
    document.getElementById('summaryBTU').textContent = `${Math.round(totalBTU).toLocaleString()} BTU/hr`;
    document.getElementById('summaryTDP').textContent = `${Math.round(totalTDP).toLocaleString()} W`;
    document.getElementById('summaryPrice').textContent = totalPrice > 0
        ? `$${Math.round(totalPrice).toLocaleString()}${hasUnpriced ? ' + unpriced items' : ''}`
        : 'Contact for pricing';

    // Update requirements
    updateRequirements();

    // Calculate memory ceiling
    const socket = chassis?.socket;
    const platform = socket ? getPlatform(socket) : null;
    if (platform && chassis?.cpuSockets && chassis?.memorySlots) {
        const selectedCpuCount = (wizardState.configuration.components?.cpu || [])
            .reduce((sum, c) => sum + (c.quantity || 0), 0);
        const activeCpus = Math.max(selectedCpuCount, 1);
        const maxMemoryGb = chassis.maxMemoryGb
            ? chassis.maxMemoryGb * Math.min(activeCpus / chassis.cpuSockets, 1)
            : activeCpus * platform.maxMemoryGbPerCpu;
        const installedMemoryGb = (wizardState.configuration.components?.ram || [])
            .reduce((sum, r) => sum + ((r.capacityGb || 0) * (r.quantity || 0)), 0);

        const memCeiling = document.getElementById('summaryMemCeiling');
        if (memCeiling) {
            memCeiling.textContent = `${installedMemoryGb.toLocaleString()} GB / ${maxMemoryGb.toLocaleString()} GB max`;
        }
    }

    // Validate configuration
    const isValid = validateConfiguration();
    document.getElementById('addToBOMButton').disabled = !isValid;
}

function updateRequirements() {
    const requirementsList = document.getElementById('requirementsList');
    requirementsList.innerHTML = '';

    const requirements = [
        {
            name: 'CPU Required',
            key: 'cpu',
            required: true,
            check: () => {
                const cpus = wizardState.configuration.components.cpu || [];
                return cpus.some(c => c.quantity > 0);
            }
        },
        {
            name: 'RAM Required',
            key: 'ram',
            required: true,
            check: () => {
                const rams = wizardState.configuration.components.ram || [];
                return rams.some(r => r.quantity > 0);
            }
        }
    ];

    requirements.forEach(req => {
        const met = req.check();
        const reqDiv = document.createElement('div');
        reqDiv.className = `requirement ${met ? 'met' : 'unmet'}`;
        reqDiv.innerHTML = `
            <span class="requirement-icon">${met ? '✓' : '✗'}</span>
            <span>${req.name}</span>
        `;
        requirementsList.appendChild(reqDiv);
    });
}

function validateConfiguration() {
    // Check CPU
    const cpus = wizardState.configuration.components.cpu || [];
    const hasCPU = cpus.some(c => c.quantity > 0);

    // Check RAM
    const rams = wizardState.configuration.components.ram || [];
    const hasRAM = rams.some(r => r.quantity > 0);

    return hasCPU && hasRAM;
}

function applyRecommendedConfig() {
    // Find and apply recommended components or components with quantity > 0 in the original data
    const components = wizardState.configuration.components;

    ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
        if (components[compType]) {
            components[compType].forEach(comp => {
                // Look for components that originally had quantity > 0 in the JSON
                // or set quantity to 1 for the first component if none are pre-selected
                if (wizardState.currentProduct.components[compType]) {
                    const originalComp = wizardState.currentProduct.components[compType].find(c => c.id === comp.id);
                    if (originalComp && originalComp.quantity > 0) {
                        comp.quantity = originalComp.quantity;
                    }
                }
            });

            // If no components selected, select first one with qty 1 for required types
            const hasSelection = components[compType].some(c => c.quantity > 0);
            if (!hasSelection && (compType === 'cpu' || compType === 'ram')) {
                if (components[compType].length > 0) {
                    components[compType][0].quantity = 1;
                }
            }
        }
    });

    renderComponentSections();
    updateWizardSummary();
}

function addConfiguredServerToBOM() {
    if (!validateConfiguration()) {
        AutoCalc.notice('Please configure required components (CPU and RAM) before adding to BOM.', document.getElementById('addToBOMButton'));
        return;
    }

    // Build device data with configured components
    const deviceData = {
        type: 'server',
        category: browserState.currentCategory,
        vendor: wizardState.currentProduct.vendor,
        name: wizardState.currentProduct.name,
        key: wizardState.currentProduct.key,
        partNumber: wizardState.currentProduct.partNumber,
        chassis: wizardState.configuration.chassis,
        components: {}
    };

    // Copy only selected components (quantity > 0)
    ['cpu', 'ram', 'storage', 'nic', 'gpu'].forEach(compType => {
        const selected = wizardState.configuration.components[compType].filter(c => c.quantity > 0);
        if (selected.length > 0) {
            deviceData.components[compType] = selected;
        }
    });

    // Add to BOM
    addDevice(deviceData, 1);

    // Close wizard
    closeServerConfigWizard();
}

// ==================== Permalink Module ====================

/** Encode the catalog devices; imported devices have no key, so they cannot be shared. */
function encodeBuild(devices) {
    return btoa(JSON.stringify({
        version: 2,
        devices: devices.filter(d => d.key).map(d => ({
            category: d.category,
            key: d.key,
            quantity: d.quantity,
            components: Object.fromEntries(Object.entries(d.components || {}).map(([type, list]) =>
                [type, Object.fromEntries(list.filter(c => c.quantity > 0).map(c => [c.id, c.quantity]))]))
        }))
    }));
}

/** Keep only the shared component quantities, within what the product allows. */
function applySharedComponents(product, shared) {
    const components = {};
    Object.entries(product.components || {}).forEach(([type, list]) => {
        const selected = list
            .map(c => ({ ...c, quantity: shared ? Math.min(parseInt(shared[type]?.[c.id]) || 0, c.maxQuantity || 99) : c.quantity }))
            .filter(c => c.quantity > 0);
        if (selected.length > 0) components[type] = selected;
    });
    return { ...product, components };
}

const afterButtons = () => document.querySelector('.action-buttons');

function generatePermalink() {
    const shareable = bomState.devices.filter(d => d.key);
    if (shareable.length === 0) {
        AutoCalc.notice('Add a device from the catalog first. Imported devices cannot be shared by link.', afterButtons());
        return;
    }
    const url = `${window.location.origin}${window.location.pathname}?build=${encodeURIComponent(encodeBuild(bomState.devices))}`;
    const skipped = bomState.devices.length - shareable.length;
    const note = skipped ? ` ${skipped} imported device(s) are not included.` : '';
    AutoCalc.copyText(url).then(
        () => AutoCalc.notice('Link copied to clipboard.' + note, afterButtons()),
        () => AutoCalc.notice('Copy this link:' + note + '\n' + url, afterButtons())
    );
}

async function loadFromPermalink() {
    const buildParam = new URLSearchParams(window.location.search).get('build');
    if (!buildParam) return;

    let decoded;
    try {
        decoded = JSON.parse(atob(buildParam));
    } catch (e) {
        console.error('Invalid build parameter:', e);
        return;
    }
    if (!decoded || !Array.isArray(decoded.devices)) return;

    let missing = 0;
    for (const shared of decoded.devices) {
        try {
            if (!Object.hasOwn(CONFIG.categories, shared.category)) throw new Error('Unknown category');
            await loadCatalog(shared.category);
            const product = browserState.allProducts.find(p => p.key === shared.key);
            if (!product) throw new Error('Unknown product');
            if (product.apiId) {
                const detail = await bomApi.get(`/systems/${product.apiId}`);
                if (!detail) throw new Error('Product details unavailable');
                product.components = systemDetailToComponents(detail);
            }
            addDevice({
                ...applySharedComponents(product, shared.components),
                category: shared.category
            }, Math.max(1, parseInt(shared.quantity) || 1));
        } catch (e) {
            console.error('Error restoring device from permalink:', e);
            missing++;
        }
    }
    if (missing) showPageError(`${missing} device(s) from the shared link could not be loaded.`);

    window.history.replaceState({}, document.title, window.location.pathname);
}

// ==================== Category Tile Helpers ====================

function showNetworkBrowser() {
    const el = document.getElementById('networkSubCategories');
    if (el) {
        el.style.display = el.style.display === 'none' ? 'block' : 'none';
    }
}

function hideNetworkBrowser() {
    const el = document.getElementById('networkSubCategories');
    if (el) el.style.display = 'none';
}

// ==================== Utility Functions ====================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatCategory(category) {
    return category.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// ==================== Event Listeners ====================

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', async function() {

    // Export CSV button
    document.getElementById('exportCSVBtn').addEventListener('click', exportToCSV);

    // Clear BOM button
    document.getElementById('clearBOMBtn').addEventListener('click', clearBOM);

    // CSV Import
    document.getElementById('csvImport').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const devices = devicesFromCsv(event.target.result);
                devices.forEach(d => addDevice(d, d.quantity));
                AutoCalc.notice(devices.length
                    ? `Imported ${devices.length} device(s) from CSV.`
                    : 'No devices found. The CSV needs a header row with a Model or Name column.', afterButtons());
                e.target.value = '';
            };
            reader.readAsText(file);
        }
    });

    // Close modals on overlay click
    document.getElementById('productBrowserModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeProductBrowser();
        }
    });

    document.getElementById('productDetailsModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeProductDetails();
        }
    });

    // Close wizard on overlay click
    document.getElementById('serverConfigWizard').addEventListener('click', function(e) {
        if (e.target === this) {
            closeServerConfigWizard();
        }
    });

    // Initialize
    calculateTotals();

    // Load from localStorage first (before permalink overrides)
    loadBOMFromLocalStorage();

    // Load from permalink if present
    await loadFromPermalink();
});
if (typeof document === 'undefined') module.exports = { CONFIG, devicesFromCsv, mergeProduct, encodeBuild, applySharedComponents };
