/* Walking survey for the Active WiFi Survey Tool.
   The page saves where and when the user clicks. A recorder script on the same laptop saves the
   signal and the time. Loading the recording places each reading along the line being walked. */
'use strict';

const WifiWalkSurvey = {
    HOLD_MS: 500,          // how long to press before the menu opens
    GAP_MS: 3000,          // warn when a line has no readings for longer than this
    MERGE_MS: 2000,        // the same value repeated within this time counts as one reading
    RECORDERS: {
        macos: {
            name: 'macOS',
            file: 'wifi-recorder-macos.js',
            command: 'osascript -l JavaScript ~/Downloads/wifi-recorder-macos.js',
            about: 'Uses osascript and the CoreWLAN library, which are both part of macOS. There is nothing to install.'
        },
        linux: {
            name: 'Linux',
            file: 'wifi-recorder-linux.sh',
            command: 'sh ~/Downloads/wifi-recorder-linux.sh',
            about: 'Uses the iw command, which most desktop systems include. Without it, the channel is not recorded.'
        }
    },

    tool: null,
    walks: [],             // { id, number, points: [{ x, y, t, type }] }
    active: null,          // the walk being recorded
    holdTimer: null,
    messages: [],

    // ---------- Recording and placement (no page needed) ----------

    parseRecording(text) {
        const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
        if (!/^time_ms,signal_dbm,/.test(lines[0])) {
            throw new Error('This is not a recording from the macOS or Linux script.');
        }
        const number = value => (value === undefined || value === '' || !Number.isFinite(Number(value)) ? null : Number(value));
        const readings = [];
        for (const line of lines.slice(1)) {
            const cells = line.split(',');
            if (cells.length < 5) continue; // an empty or half-written last line
            const t = number(cells[0]);
            const signal = number(cells[1]);
            if (t === null || (signal !== null && (signal >= 0 || signal < -120))) continue;
            readings.push({ t, signal, noise: number(cells[2]), channel: number(cells[3]), band: cells[4].trim() });
        }
        if (!readings.length) throw new Error('The recording has no readings in it.');
        return readings.sort((a, b) => a.t - b.t);
    },

    // The lines that were walked. Time spent paused is left out.
    segments(walk) {
        const result = [];
        for (let i = 1; i < walk.points.length; i++) {
            if (walk.points[i - 1].type !== 'pause') result.push([walk.points[i - 1], walk.points[i]]);
        }
        return result;
    },

    // Joins quick repeats of one value, because laptops often repeat a value until they have a new one
    mergeRepeats(readings) {
        const groups = [];
        for (const r of readings) {
            const group = groups[groups.length - 1];
            if (group && group[0].signal === r.signal && group[0].channel === r.channel && group[0].band === r.band &&
                r.t - group[0].t < this.MERGE_MS) {
                group.push(r);
            } else {
                groups.push([r]);
            }
        }
        return groups.map(group => ({ ...group[0], t: (group[0].t + group[group.length - 1].t) / 2 }));
    },

    placeReadings(walk, readings) {
        const placed = [];
        const gaps = [];
        const channels = [];
        let disconnected = 0;
        this.segments(walk).forEach(([from, to], index) => {
            const during = readings.filter(r => r.t >= from.t && (r.t < to.t || (to.type === 'stop' && r.t === to.t)));
            const good = during.filter(r => r.signal !== null);
            disconnected += during.length - good.length;

            const times = [from.t, ...good.map(r => r.t), to.t];
            const longest = Math.max(...times.slice(1).map((t, i) => t - times[i]));
            if (longest > this.GAP_MS) gaps.push({ line: index + 1, seconds: Math.round(longest / 1000) });

            for (const r of good) {
                const channel = r.channel === null ? '' : r.channel + (r.band ? ' (' + r.band + ' GHz)' : '');
                if (channel && channels[channels.length - 1] !== channel) channels.push(channel);
            }
            for (const r of this.mergeRepeats(good)) {
                const part = to.t === from.t ? 0 : (r.t - from.t) / (to.t - from.t);
                placed.push({ ...r, x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part });
            }
        });
        return { placed, gaps, channels, disconnected };
    },

    // ---------- Page ----------

    attach(tool) {
        this.tool = tool;
        this.buildPanel();
        this.buildRecorders();
        this.buildMenu();
        window.addEventListener('beforeunload', e => {
            if (this.active || this.waiting().length) e.preventDefault();
        });
        tool.canvas.addEventListener('contextmenu', e => {
            if (e.pointerType === 'touch') { // a long press on a touch screen
                e.preventDefault();
                this.openMenu(e.clientX, e.clientY, Date.now());
            }
        });
        this.refresh();
    },

    element(tag, props = {}, ...children) {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
    },

    buildPanel() {
        const el = this.element;
        this.stepText = el('div', { id: 'walkStep', className: 'walk-step' });
        this.stepText.setAttribute('role', 'status');
        this.report = el('div', { id: 'walkReport', className: 'walk-report' });
        this.loadButton = el('button', { id: 'loadRecordingBtn', type: 'button', className: 'rf-btn rf-btn-primary', textContent: 'Load Recording (CSV)' });
        const input = el('input', { id: 'recordingInput', type: 'file', accept: '.csv', hidden: true });
        this.loadButton.addEventListener('click', () => input.click());
        input.addEventListener('change', async () => {
            const file = input.files[0];
            if (file) this.loadRecording(await file.text());
            input.value = '';
        });
        const link = el('a', { href: '#wifiRecorders', textContent: 'Get the recorder script' });
        const section = el('div', { id: 'walkSection', className: 'rf-section' },
            el('div', { className: 'rf-section-title', textContent: 'Walking Survey' }),
            this.stepText, this.loadButton, input, this.report, link);
        document.getElementById('surveyPointsSection').before(section);
    },

    buildRecorders() {
        const el = this.element;
        const box = el('section', { id: 'wifiRecorders', className: 'walk-recorders' },
            el('h2', { textContent: 'Record signal readings as you walk' }),
            el('p', { textContent: 'A short script on your laptop records the Wi-Fi signal every half second while you click your route on the map above. Choose the script for your laptop, and read it before you run it. This is the same file you download.' }));

        const steps = el('ol');
        for (const step of [
            'Connect the laptop to the Wi-Fi network you want to test, and upload your floor plan on this page.',
            'Download the script for your system and start it in a terminal. Check that the number of readings goes up, then leave it running.',
            'On the map, click and hold where you are standing, then choose Start survey.',
            'Walk in a straight line at a steady pace. Click once at each spot where you turn.',
            'If you need to stand still, click and hold, then choose Pause survey. Click and hold again and choose Resume survey.',
            'At the end, click and hold where you are standing, then choose Stop survey.',
            'Press Ctrl+C in the terminal, then use Load Recording on this page. The file is in your home folder and its name starts with wifi-recording.'
        ]) steps.append(el('li', { textContent: step }));
        box.append(steps);

        for (const recorder of Object.values(this.RECORDERS)) {
            const url = '/assets/recorders/' + recorder.file;
            const code = el('code', { textContent: 'Loading the script...' });
            const copy = el('button', { type: 'button', className: 'rf-btn rf-btn-secondary', textContent: 'Copy script', disabled: true });
            const copyCommand = el('button', { type: 'button', className: 'rf-btn rf-btn-secondary', textContent: 'Copy command' });
            this.copyOnClick(copy, () => code.textContent);
            this.copyOnClick(copyCommand, () => recorder.command);
            const pre = el('pre', { tabIndex: 0 }, code);
            pre.setAttribute('aria-label', recorder.name + ' script');
            box.append(el('details', { open: this.looksLike(recorder.name) },
                el('summary', { textContent: recorder.name + ' script' }),
                el('p', { textContent: recorder.about + ' It saves only the time, signal, noise (macOS only), channel and band to a file in your home folder. It does not save network names, send anything over the network, or need sudo.' }),
                el('div', { className: 'walk-buttons' },
                    el('a', { className: 'rf-btn rf-btn-primary', href: url, download: recorder.file, textContent: 'Download' }),
                    copy,
                    el('a', { href: 'https://github.com/51qwerty/baud9600/blob/main/files' + url, textContent: 'View on GitHub' })),
                el('p', { textContent: 'To start it from your Downloads folder:' }),
                el('div', { className: 'walk-buttons' }, el('code', { className: 'walk-command', textContent: recorder.command }), copyCommand),
                pre));
            fetch(url).then(response => {
                if (!response.ok) throw new Error(response.status);
                return response.text();
            }).then(text => {
                code.textContent = text;
                copy.disabled = false;
            }).catch(() => {
                code.textContent = 'The script could not be shown here. Use the GitHub link above to read it.';
            });
        }
        document.querySelector('.rf-outer-table').after(box);
    },

    looksLike(name) {
        const mac = /Mac/.test(navigator.userAgent);
        return name === 'macOS' ? mac : !mac && /Linux/.test(navigator.userAgent);
    },

    copyOnClick(button, getText) {
        const label = button.textContent;
        button.addEventListener('click', () => {
            navigator.clipboard.writeText(getText()).then(() => 'Copied!', () => 'Could not copy').then(result => {
                button.textContent = result;
                setTimeout(() => { button.textContent = label; }, 2000);
            });
        });
    },

    buildMenu() {
        this.menu = this.element('div', { id: 'walkMenu', className: 'walk-menu', hidden: true });
        this.menu.setAttribute('role', 'menu');
        document.body.append(this.menu);
        // Any press outside the menu closes it, and does nothing else
        document.addEventListener('mousedown', e => {
            if (!this.menu.hidden && !this.menu.contains(e.target)) {
                this.closeMenu();
                e.stopPropagation();
                e.preventDefault();
            }
        }, true);
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') this.closeMenu();
        });
    },

    // ---------- Click and hold ----------

    startHold(event) {
        this.cancelHold();
        const { clientX, clientY } = event;
        const pressedAt = Date.now();
        this.holdTimer = setTimeout(() => {
            this.holdTimer = null;
            this.tool.state.mouse.isDown = false; // so letting go is not also a click
            this.openMenu(clientX, clientY, pressedAt);
        }, this.HOLD_MS);
    },

    cancelHold() {
        clearTimeout(this.holdTimer);
        this.holdTimer = null;
    },

    get paused() {
        return !!this.active && this.active.points[this.active.points.length - 1].type === 'pause';
    },

    openMenu(clientX, clientY, pressedAt) {
        const tool = this.tool;
        if (tool.state.modal.isOpen || tool.state.calibration.isCalibrating) return;
        if (!tool.state.floorPlan.image) {
            tool.updateStatus('Please upload a floor plan first');
            return;
        }
        const spot = tool.screenToCanvas(clientX, clientY);
        // Setting off counts from the menu choice. Arriving counts from the press.
        const leave = type => () => this.mark(spot, type, Date.now());
        const arrive = type => () => this.mark(spot, type, pressedAt);
        let options;
        if (!this.active) options = [['Start survey', leave('start')]];
        else if (this.paused) options = [['Resume survey', leave('resume')], ['Stop survey', () => this.stopWhilePaused()]];
        else options = [['Stop survey', arrive('stop')], ['Pause survey', arrive('pause')]];
        if (this.active) options.push(['Undo last click', () => this.undo()]);

        this.menu.replaceChildren(...options.map(([label, action]) => {
            const button = this.element('button', { type: 'button', textContent: label });
            button.setAttribute('role', 'menuitem');
            button.addEventListener('click', () => {
                this.closeMenu();
                action();
            });
            return button;
        }));
        this.menu.hidden = false;
        this.menu.style.left = Math.max(0, Math.min(clientX + 8, window.innerWidth - this.menu.offsetWidth - 8)) + 'px';
        this.menu.style.top = Math.max(0, Math.min(clientY + 8, window.innerHeight - this.menu.offsetHeight - 8)) + 'px';
    },

    closeMenu() {
        this.menu.hidden = true;
    },

    // ---------- The walk ----------

    mark(spot, type, t) {
        if (type === 'start') {
            const number = Math.max(0, ...this.walks.map(w => w.number)) + 1;
            this.active = { id: this.newId(), number, points: [] };
            this.walks.push(this.active);
            this.messages = [];
        }
        this.active.points.push({ x: spot.x, y: spot.y, t, type });
        if (type === 'stop') this.active = null;
        this.refresh();
    },

    // A single click on the map during a walk
    click(spot, t) {
        if (this.paused) {
            this.tool.updateStatus('The survey is paused. Click and hold where you are standing to resume.');
            return;
        }
        this.mark(spot, 'turn', t);
    },

    stopWhilePaused() {
        this.active.points[this.active.points.length - 1].type = 'stop';
        this.active = null;
        this.refresh();
    },

    undo() {
        this.active.points.pop();
        if (!this.active.points.length) {
            this.walks = this.walks.filter(w => w !== this.active);
            this.active = null;
        }
        this.refresh();
    },

    newId() {
        return 'walk-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
    },

    readingsFor(walk) {
        return this.tool.state.surveyPoints.filter(p => p.walkId === walk.id);
    },

    // Finished walks that still need a recording
    waiting() {
        return this.walks.filter(w => w !== this.active && !this.readingsFor(w).length);
    },

    remove(id) {
        this.walks = this.walks.filter(w => w.id !== id);
        if (this.active && this.active.id === id) this.active = null;
        this.tool.setPoints(this.tool.state.surveyPoints.filter(p => p.walkId !== id));
        this.messages = [];
        this.refresh();
    },

    clear() {
        this.walks = [];
        this.active = null;
        this.messages = [];
        this.refresh();
    },

    loadRecording(text) {
        let readings;
        try {
            readings = this.parseRecording(text);
        } catch (error) {
            this.messages = [{ warning: true, text: error.message }];
            this.refresh();
            return;
        }
        const messages = [];
        let matched = 0;
        let points = this.tool.state.surveyPoints;
        for (const walk of this.walks.filter(w => w !== this.active)) {
            const result = this.placeReadings(walk, readings);
            const name = 'Walk ' + walk.number;
            if (!result.placed.length) {
                if (!this.readingsFor(walk).length) messages.push({ warning: true, text: name + ': this recording has no signal readings from that time.' });
                continue;
            }
            matched++;
            points = points.filter(p => p.walkId !== walk.id).concat(result.placed.map((r, i) => ({
                id: walk.id + '-' + i,
                walkId: walk.id,
                x: r.x,
                y: r.y,
                signalDbm: r.signal,
                label: name,
                timestamp: new Date(r.t).toISOString(),
                data: { noise: r.noise, channel: r.channel, band: r.band }
            })));
            messages.push({ text: name + ': ' + result.placed.length + ' readings placed.' });
            for (const gap of result.gaps) {
                messages.push({ warning: true, text: name + ', line ' + gap.line + ': no readings for ' + gap.seconds + ' seconds.' });
            }
            if (result.disconnected) {
                messages.push({ warning: true, text: name + ': not connected to Wi-Fi for ' + result.disconnected + ' readings. Those spots may have no coverage.' });
            }
            if (result.channels.length > 1) {
                messages.push({ warning: true, text: name + ': the laptop changed channel (' + result.channels.join(', then ') + '), so part of the map may show a different access point or band.' });
            }
        }
        if (!matched) {
            const clock = t => new Date(t).toLocaleString();
            messages.push({ warning: true, text: 'The recording runs from ' + clock(readings[0].t) + ' to ' + clock(readings[readings.length - 1].t) + '. Check that the script was running on this laptop during the walk.' });
        }
        this.messages = messages;
        if (matched) {
            this.tool.setPoints(points);
            this.tool.updateStatus('Recording loaded');
        }
        this.refresh();
    },

    refresh() {
        const finished = this.walks.filter(w => w !== this.active);
        let step;
        if (this.paused) step = 'Paused. Click and hold where you are standing to resume or stop.';
        else if (this.active) step = 'Recording walk ' + this.active.number + ' (' + this.active.points.length + ' clicks). Walk in a straight line and click where you turn. Click and hold to stop or pause.';
        else if (this.waiting().length) step = 'Walk saved. Stop the script with Ctrl+C, then load its recording.';
        else step = 'Start the recorder script, then click and hold on the map where you are standing.';
        this.stepText.textContent = step;
        this.stepText.classList.toggle('active', !!this.active);
        this.loadButton.disabled = !finished.length;
        this.report.replaceChildren(...this.messages.map(m =>
            this.element('div', { className: m.warning ? 'walk-warning' : '', textContent: m.text })));
        this.tool.updateSurveyPointsList();
        this.tool.render();
    },

    // Rows for the points list: one for each walk
    listRows() {
        return this.walks.map(walk => {
            const readings = this.readingsFor(walk);
            const average = readings.reduce((sum, p) => sum + p.signalDbm, 0) / readings.length;
            const detail = walk === this.active ? 'recording' : readings.length ? readings.length + ' readings, average ' + Math.round(average) + ' dBm' : 'no readings yet';
            const button = this.element('button', { type: 'button', className: 'delete-btn', title: 'Delete walk', textContent: 'X' });
            button.addEventListener('click', () => {
                if (confirm('Delete walk ' + walk.number + ' and its readings?')) this.remove(walk.id);
            });
            return this.element('div', { className: 'survey-point-item walk-item' },
                this.element('span', { textContent: 'Walk ' + walk.number + ' (' + detail + ')' }), button);
        });
    },

    draw(ctx, scale) {
        ctx.save();
        for (const walk of this.walks) {
            ctx.strokeStyle = '#007bff';
            ctx.lineWidth = 2 / scale;
            for (const [from, to] of this.segments(walk)) {
                ctx.beginPath();
                ctx.moveTo(from.x, from.y);
                ctx.lineTo(to.x, to.y);
                ctx.stroke();
            }
            walk.points.forEach((point, i) => {
                ctx.beginPath();
                ctx.arc(point.x, point.y, 8 / scale, 0, Math.PI * 2);
                ctx.fillStyle = '#007bff';
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold ' + 9 / scale + 'px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(i + 1, point.x, point.y);
            });
        }
        ctx.restore();
    },

    // ---------- Backup ----------

    importWalks(saved, points) {
        const ids = new Map();
        let number = Math.max(0, ...this.walks.map(w => w.number));
        for (const walk of Array.isArray(saved) ? saved : []) {
            const clicks = (Array.isArray(walk.points) ? walk.points : []).filter(p => [p.x, p.y, p.t].every(Number.isFinite));
            if (clicks.length < 2) continue;
            const id = this.newId();
            ids.set(walk.id, { id, number: ++number });
            this.walks.push({ id, number, points: clicks.map(({ x, y, t, type }) => ({ x, y, t, type })) });
        }
        return points.map(p => {
            const walk = ids.get(p.walkId);
            const { walkId, ...rest } = p;
            return walk ? { ...rest, walkId: walk.id, label: 'Walk ' + walk.number } : rest;
        });
    }
};

if (typeof module !== 'undefined') module.exports = WifiWalkSurvey;
