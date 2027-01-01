#!/bin/sh
# Wi-Fi signal recorder for the baud9600.com survey tool (Linux)
#
# Start:  sh wifi-recorder-linux.sh
# Stop:   press Ctrl+C
#
# Every half second this reads the signal of the Wi-Fi network you are
# connected to, and adds one line to a new file in your home folder.
#
# It saves the time, signal, channel and band. It does not save network names
# or addresses, send anything over the network, or need sudo.

export LC_ALL=C
PATH="$PATH:/usr/sbin:/sbin"   # some systems keep "iw" here

# Find the wireless adapter. To choose one yourself, add its name when you
# start the script:  sh wifi-recorder-linux.sh wlan1
adapter="$1"
if [ -z "$adapter" ]; then
    for folder in /sys/class/net/*/phy80211; do
        [ -e "$folder" ] || continue
        name=$(basename "$(dirname "$folder")")
        [ -n "$adapter" ] || adapter="$name"
        # Prefer an adapter that is connected
        if [ "$(cat "/sys/class/net/$name/operstate")" = "up" ]; then
            adapter="$name"
            break
        fi
    done
fi
if [ -z "$adapter" ]; then
    echo "No Wi-Fi adapter found." >&2
    exit 1
fi

# "iw" gives the signal and channel. Without it, Linux itself can usually
# still give the signal.
if command -v iw >/dev/null; then
    use_iw=yes
elif [ -r /proc/net/wireless ]; then
    use_iw=no
    echo "The iw command is not installed, so the channel will not be recorded."
else
    echo "Please install the iw package, then start this script again." >&2
    exit 1
fi

# The time in milliseconds
now() {
    date +%s%3N
}
case "$(now)" in
    *[!0-9]*) echo "This script needs the GNU version of the date command." >&2; exit 1 ;;
esac

# Prints: signal,noise,channel,band   (Linux does not give the noise here)
read_wifi() {
    if [ "$use_iw" = yes ]; then
        iw dev "$adapter" link 2>/dev/null | awk '
            $1 == "freq:"   { freq = int($2) }
            $1 == "signal:" { signal = $2 }
            END {
                if (signal == "") { print ",,,"; exit }
                if (freq == 2484)      { channel = 14;                band = "2.4" }
                else if (freq > 5950)  { channel = (freq - 5950) / 5; band = "6" }
                else if (freq > 5000)  { channel = (freq - 5000) / 5; band = "5" }
                else if (freq > 2407)  { channel = (freq - 2407) / 5; band = "2.4" }
                print signal ",," channel "," band
            }'
    else
        awk -v adapter="$adapter:" '
            $1 == adapter && $4 < 0 { signal = int($4) }
            END { print signal ",,," }' /proc/net/wireless
    fi
}

file="$HOME/wifi-recording-$(date +%Y%m%d-%H%M%S).csv"
echo "time_ms,signal_dbm,noise_dbm,channel,band" > "$file" || exit 1

echo "Recording $adapter to $file"
echo "Leave this window open while you walk. Press Ctrl+C to stop."
trap 'printf "\nStopped. Load this file on the survey page:\n%s\n" "$file"; exit 0' INT TERM

count=0
while true; do
    time=$(now)
    reading=$(read_wifi)
    echo "$time,$reading" >> "$file"
    count=$((count + 1))
    signal=${reading%%,*}
    if [ -n "$signal" ]; then
        printf '\r%s readings, signal now %s dBm      ' "$count" "$signal"
    else
        printf '\r%s readings, not connected to Wi-Fi  ' "$count"
    fi
    sleep 0.5
done
