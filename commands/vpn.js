module.exports = async (sock, m, command, text) => {
    const from = m.key.remoteJid;

    switch (command) {
        case 'sni': case 'host': {
            if (!text) return sock.sendMessage(from, { text: "🔍 *VXR SYSTEM:* Enter a domain to check (e.g., !sni google.com)" });
            await sock.sendMessage(from, { text: `🛰️ *VXR-ENGINE:* Scanning ${text} for active SNI bugs...` });
            // Add your bug-hunting logic or API call here
            break;
        }
        
        case 'payload': {
            if (!text) return sock.sendMessage(from, { text: "📝 *VXR SYSTEM:* Enter host for payload." });
            const payload = `GET / HTTP/1.1[crlf]Host: ${text}[crlf]Connection: Keep-Alive[crlf][crlf]`;
            await sock.sendMessage(from, { text: `✅ *VXR GENERATED PAYLOAD:*\n\n\`\`\`${payload}\`\`\`` });
            break;
        }
    }
};

