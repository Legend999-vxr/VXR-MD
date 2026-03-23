module.exports = async (sock, m, command, text) => {
    const from = m.key.remoteJid;
    if (command === 'payload') {
        const p = `GET / HTTP/1.1[crlf]Host: ${text || 'google.com'}[crlf]Connection: Keep-Alive[crlf][crlf]`;
        await sock.sendMessage(from, { text: `✅ *PAYLOAD:*\n\`\`\`${p}\`\`\`` });
    }
    // Add 15+ network tool cases here
};

