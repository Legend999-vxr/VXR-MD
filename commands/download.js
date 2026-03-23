const fs = require('fs');

module.exports = async (sock, sender, command, args) => {
    switch (command) {
        case 'list':
            const files = fs.readdirSync("/sdcard/Download/").filter(f => f.includes("."));
            await sock.sendMessage(sender, { text: "*📂 SQUAD REPOSITORY:*\n\n" + files.join("\n") });
            break;
        case 'movie':
            await sock.sendMessage(sender, { text: "🎬 *VXR MOVIES:* Searching global mirrors for: " + args.join(" ") });
            break;
        case 'fb':
            await sock.sendMessage(sender, { text: "📥 *FACEBOOK:* Fetching video from Meta servers..." });
            break;
    }
};

