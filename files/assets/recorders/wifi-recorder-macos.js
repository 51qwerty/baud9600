// Wi-Fi signal recorder for the baud9600.com survey tool (macOS)
//
// Start:  osascript -l JavaScript wifi-recorder-macos.js
// Stop:   press Ctrl+C
//
// Every half second this reads the signal of the Wi-Fi network you are
// connected to, and adds one line to a new file in your home folder.
//
// It saves the time, signal, noise, channel and band. It does not save network
// names or addresses, send anything over the network, or need sudo.
//
// osascript is part of macOS, and CoreWLAN is Apple's own Wi-Fi library.

ObjC.import('Foundation');
ObjC.import('CoreWLAN');

const BANDS = { 1: '2.4', 2: '5', 3: '6' }; // Apple's numbers for each band, in GHz

// Prints to the Terminal window
function show(text) {
    $.NSFileHandle.fileHandleWithStandardOutput.writeData($(text).dataUsingEncoding($.NSUTF8StringEncoding));
}

// Returns [signal, noise, channel, band], with blanks when not connected
function readWifi() {
    const wifi = $.CWWiFiClient.sharedWiFiClient.interface;
    if (wifi.isNil()) return ['', '', '', ''];
    const signal = Number(wifi.rssiValue);
    if (signal === 0) return ['', '', '', '']; // macOS gives 0 when not connected
    const noise = Number(wifi.noiseMeasurement);
    const channel = wifi.wlanChannel;
    if (channel.isNil()) return [signal, noise || '', '', ''];
    return [signal, noise || '', Number(channel.channelNumber), BANDS[Number(channel.channelBand)] || ''];
}

// Makes a name such as wifi-recording-20270131-142530.csv
function fileName() {
    const two = number => String(number).padStart(2, '0');
    const d = new Date();
    return 'wifi-recording-' + d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) +
        '-' + two(d.getHours()) + two(d.getMinutes()) + two(d.getSeconds()) + '.csv';
}

function record() {
    const path = ObjC.unwrap($.NSHomeDirectory()) + '/' + fileName();
    const heading = $('time_ms,signal_dbm,noise_dbm,channel,band\n');
    if (!heading.writeToFileAtomicallyEncodingError(path, true, $.NSUTF8StringEncoding, null)) {
        show('Could not create ' + path + '\n');
        return;
    }
    const file = $.NSFileHandle.fileHandleForWritingAtPath(path);
    file.seekToEndOfFile;

    show('Recording to ' + path + '\n');
    show('Leave this window open while you walk. Press Ctrl+C to stop, then load that file on the survey page.\n');

    let count = 0;
    while (true) {
        const reading = readWifi();
        file.writeData($(Date.now() + ',' + reading.join(',') + '\n').dataUsingEncoding($.NSUTF8StringEncoding));
        count++;
        show('\r' + count + ' readings, ' +
            (reading[0] === '' ? 'not connected to Wi-Fi  ' : 'signal now ' + reading[0] + ' dBm      '));
        $.NSThread.sleepForTimeInterval(0.5);
    }
}

record();
