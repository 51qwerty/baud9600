/**
 * Baud9600 Network Tools - Common JavaScript Utilities
 * Shared functionality for session persistence, tooltips, and UX enhancements
 */

// Session Persistence Manager
class SessionManager {
    constructor(toolName) {
        this.toolName = toolName;
        this.storageKey = `baud9600_${toolName}_session`;
        this.autoSaveInterval = null;
    }

    /**
     * Save current form state to sessionStorage
     */
    save(data) {
        try {
            const sessionData = {
                timestamp: new Date().toISOString(),
                data: data
            };
            sessionStorage.setItem(this.storageKey, JSON.stringify(sessionData));
            this.updateStatusIndicator(true);
            return true;
        } catch (e) {
            console.error('Failed to save session:', e);
            return false;
        }
    }

    /**
     * Load session data
     */
    load() {
        try {
            const stored = sessionStorage.getItem(this.storageKey);
            if (!stored) return null;

            const session = JSON.parse(stored);
            return session.data;
        } catch (e) {
            console.error('Failed to load session:', e);
            return null;
        }
    }

    /**
     * Clear session data
     */
    clear() {
        sessionStorage.removeItem(this.storageKey);
        this.updateStatusIndicator(false);
    }

    /**
     * Start auto-save (saves every 10 seconds when data changes)
     */
    startAutoSave(getDataFn) {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
        }

        this.autoSaveInterval = setInterval(() => {
            const data = getDataFn();
            if (data) {
                this.save(data);
            }
        }, 10000); // 10 seconds
    }

    /**
     * Stop auto-save
     */
    stopAutoSave() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
            this.autoSaveInterval = null;
        }
    }

    /**
     * Update the session status indicator
     */
    updateStatusIndicator(saved) {
        const statusEl = document.getElementById('sessionStatus');
        if (statusEl) {
            if (saved) {
                statusEl.textContent = '✓ Auto-saved';
                statusEl.className = 'session-status saved';
            } else {
                statusEl.textContent = 'Not saved';
                statusEl.className = 'session-status';
            }
        }
    }

    /**
     * Prompt user to restore previous session
     */
    promptRestore() {
        const data = this.load();
        if (!data) return null;

        const restoreBanner = document.getElementById('restoreBanner');
        if (restoreBanner) {
            restoreBanner.style.display = 'block';
        }

        return data;
    }
}

// Tooltip Initialization
function initializeTooltips() {
    // Tooltips are CSS-based, but we can add dynamic ones here if needed
    document.querySelectorAll('[data-tooltip]').forEach(el => {
        el.classList.add('tooltip-trigger');
    });
}

// How to Use Panel Toggle
function initializeHowToUse() {
    const header = document.querySelector('.how-to-use-header');
    if (header) {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.toggle-icon');

            if (content.classList.contains('active')) {
                content.classList.remove('active');
                if (icon) icon.textContent = '▼';
            } else {
                content.classList.add('active');
                if (icon) icon.textContent = '▲';
            }
        });
    }
}

// Copy to Clipboard Utility
function copyToClipboard(text, buttonEl) {
    navigator.clipboard.writeText(text).then(() => {
        if (buttonEl) {
            const originalText = buttonEl.textContent;
            buttonEl.textContent = '✓ Copied!';
            buttonEl.style.background = '#4CAF50';

            setTimeout(() => {
                buttonEl.textContent = originalText;
                buttonEl.style.background = '';
            }, 2000);
        }
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy to clipboard');
    });
}

// URL Parameter Encoding/Decoding
function encodeToURL(data) {
    try {
        const json = JSON.stringify(data);
        const encoded = btoa(json);
        return encoded;
    } catch (e) {
        console.error('Failed to encode data:', e);
        return null;
    }
}

function decodeFromURL(encoded) {
    try {
        const json = atob(encoded);
        return JSON.parse(json);
    } catch (e) {
        console.error('Failed to decode data:', e);
        return null;
    }
}

// Generate Shareable Link
function generateShareableLink(data) {
    const encoded = encodeToURL(data);
    if (!encoded) return null;

    const url = new URL(window.location.href);
    url.searchParams.set('config', encoded);
    return url.toString();
}

// Load from URL Parameters
function loadFromURLParams() {
    const params = new URLSearchParams(window.location.search);
    const config = params.get('config');

    if (config) {
        return decodeFromURL(config);
    }

    return null;
}

// Debounce Utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Format Number with Commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Initialize Session Controls UI
function initializeSessionControls(toolName) {
    const container = document.querySelector('.calc-container');
    if (!container) return;

    const sessionControlsHTML = `
        <div class="session-controls" id="sessionControls">
            <span class="session-status" id="sessionStatus">Not saved</span>
            <button class="btn btn-small btn-secondary" onclick="clearSession()">Clear Saved Data</button>
        </div>
    `;

    // Insert after header
    const header = container.querySelector('.calc-header');
    if (header && header.nextSibling) {
        header.insertAdjacentHTML('afterend', sessionControlsHTML);
    }
}

// Initialize Restore Banner
function initializeRestoreBanner() {
    const container = document.querySelector('.calc-container');
    if (!container) return;

    const restoreBannerHTML = `
        <div id="restoreBanner" class="alert alert-info" style="display: none;">
            <strong>Previous session found!</strong>
            <button class="btn btn-small btn-primary" onclick="restoreSession()" style="margin: 0 10px;">Restore</button>
            <button class="btn btn-small btn-secondary" onclick="dismissRestore()">Start Fresh</button>
        </div>
    `;

    // Insert after session controls
    const sessionControls = container.querySelector('#sessionControls');
    if (sessionControls) {
        sessionControls.insertAdjacentHTML('afterend', restoreBannerHTML);
    }
}

// Staggered Card Animation
function animateCards(containerSelector, delay = 100) {
    const cards = document.querySelectorAll(`${containerSelector} .card, ${containerSelector} .result-card`);
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * delay);
    });
}

// Initialize common features on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeTooltips();
        initializeHowToUse();
    });
} else {
    initializeTooltips();
    initializeHowToUse();
}

// Export for use in individual tools
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SessionManager,
        copyToClipboard,
        generateShareableLink,
        loadFromURLParams,
        debounce,
        escapeHtml,
        formatNumber,
        animateCards
    };
}
