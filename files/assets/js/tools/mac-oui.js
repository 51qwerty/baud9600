/* MAC Address OUI Lookup */
// Embedded MAC OUI database
// Load MAC database from external JSON
let macDatabase = [];
let databaseLoaded = false;

async function loadDatabase() {
    try {
        const response = await fetch('/assets/js/mac_address_vendor_database.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        macDatabase = await response.json();
        databaseLoaded = true;
        lookup.update();

        // Update stats display
        const stats = document.getElementById('dbStats');
        stats.textContent = `${macDatabase.length.toLocaleString()} entries loaded`;

        console.log(`Loaded ${macDatabase.length} MAC address entries`);
    } catch (error) {
        console.error('Error loading MAC database:', error);
        const stats = document.getElementById('dbStats');
        stats.textContent = 'Error loading database';
        stats.style.color = 'red';
    }
}

// Normalize MAC address input
function normalizeMac(mac) {
    // Remove all non-hex characters
    let normalized = mac.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();
    return normalized;
}

// Format MAC address with colons
function formatMac(mac) {
    let clean = mac.replace(/[^0-9A-Fa-f]/g, '');
    let formatted = '';
    for (let i = 0; i < clean.length && i < 12; i += 2) {
        if (i > 0) formatted += ':';
        formatted += clean.substr(i, 2);
    }
    return formatted.toUpperCase();
}

// Vendor names come from a downloaded list, so never insert them as HTML
function escapeHtml(text) {
    return String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Search for MAC address in database
function searchMAC() {
    const input = document.getElementById('macInput').value.trim();
    const resultsDiv = document.getElementById('results');

    const normalized = normalizeMac(input);
    if (!input) {
        resultsDiv.classList.remove('show');
        return;
    }
    if (/[^0-9a-f:.\-\s]/i.test(input) || normalized.length > 12) {
        throw AutoCalc.error('Enter a MAC address such as 00:1A:2B:3C:4D:5E.', 'macInput');
    }
    if (normalized.length < 6) {
        throw AutoCalc.error('Enter at least the first 6 characters of the MAC address.', 'macInput');
    }
    if (!databaseLoaded) {
        resultsDiv.innerHTML = '<div class="info">Loading the vendor database...</div>';
        resultsDiv.classList.add('show');
        return;
    }

    // Search for exact or partial matches
    let matches = macDatabase.filter(entry => {
        const entryPrefix = entry.macPrefix.replace(/:/g, '');
        const inputPrefix = normalized.substring(0, entryPrefix.length);
        return entryPrefix === inputPrefix || inputPrefix.startsWith(entryPrefix);
    });

    // Longer prefixes are more specific
    matches.sort((a, b) => b.macPrefix.length - a.macPrefix.length);

    if (matches.length === 0) {
        resultsDiv.innerHTML = `
            <div class="info">
                <strong>No match found</strong><br>
                The MAC address <code>${formatMac(normalized)}</code> is not in the IEEE OUI database.<br>
                This could be a locally administered address or a private/virtual MAC address.
            </div>
        `;
        resultsDiv.classList.add('show');
        return;
    }

    // Display results (show most specific match first)
    let html = '';

    if (matches.length > 1) {
        html += `<div class="info">Found ${matches.length} matching entries. Showing most specific match first.</div>`;
    }

    matches.slice(0, 3).forEach((match, index) => {
        const isPrivate = match.private ? ' (Private)' : '';
        html += `
            <div class="result-row">
                ${index === 0 ? '<h3>Match Found</h3>' : '<h4>Alternative Match</h4>'}
                <div><span class="result-label">MAC Address Entered:</span><span class="result-value mac">${formatMac(normalized)}</span></div>
                <div><span class="result-label">Prefix:</span><span class="result-value mac">${match.macPrefix}</span></div>
                <div><span class="result-label">Vendor:</span><span class="result-value">${escapeHtml(match.vendorName || 'N/A')}${isPrivate}</span></div>
                <div><span class="result-label">Block Type:</span><span class="result-value">${match.blockType}</span></div>
                <div><span class="result-label">Last Updated:</span><span class="result-value">${match.lastUpdate}</span></div>
            </div>
        `;
    });

    resultsDiv.innerHTML = html;
    resultsDiv.classList.add('show');
}

// Auto-format input as user types
document.getElementById('macInput').addEventListener('input', function(e) {
    let value = e.target.value;
    let cursorPos = e.target.selectionStart;

    // Only auto-format if user is typing (not deleting)
    if (value.length > this.lastLength) {
        let normalized = normalizeMac(value);
        if (normalized.length <= 12) {
            let formatted = '';
            for (let i = 0; i < normalized.length; i += 2) {
                if (i > 0) formatted += ':';
                formatted += normalized.substr(i, 2);
            }
            e.target.value = formatted;

            // Adjust cursor position
            if (cursorPos % 3 === 0 && cursorPos > 0) {
                e.target.selectionStart = e.target.selectionEnd = cursorPos + 1;
            }
        }
    }

    this.lastLength = value.length;
});

const lookup = AutoCalc.bind({ fields: ['macInput'], results: ['results'], copy: false, run: searchMAC });
loadDatabase();
