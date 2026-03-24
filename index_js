// --- VXR-MD MODULAR COMMAND ENGINE ---
sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0];
    if (!m.message || m.key.fromMe) return;

    const from = m.key.remoteJid;
    const type = Object.keys(m.message)[0];
    const body = (type === 'conversation') ? m.message.conversation : (type === 'extendedTextMessage') ? m.message.extendedTextMessage.text : (type === 'imageMessage') ? m.message.imageMessage.caption : '';
    const prefix = "!"; // Your bot prefix
    const isCmd = body.startsWith(prefix);
    const command = isCmd ? body.slice(prefix.length).trim().split(/ +/).shift().toLowerCase() : "";
    const args = body.trim().split(/ +/).slice(1);
    const text = args.join(" ");

    if (isCmd) {
        // Load modules dynamically
        const download = require("./commands/download_js");
        const vpn = require("./commands/vpn_js");
        const group = require("./commands/group_js");
        const fun = require("./commands/fun_js");

        // Execute
        await download(sock, m, command, text);
        await vpn(sock, m, command, text);
        await group(sock, m, command, text);
        await fun(sock, m, command, text);
    }
});

