const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys");
const pino = require("pino");

async function startVXR() {
    const { state, saveCreds } = await useMultiFileAuthState('session');
    const sock = makeWASocket({ auth: state, logger: pino({ level: "silent" }) });

    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('messages.upsert', async ({ messages }) => {
        const m = messages[0];
        if (!m.message || m.key.fromMe) return;

        const from = m.key.remoteJid;
        const body = m.message.conversation || m.message.extendedTextMessage?.text || "";
        const command = body.toLowerCase().split(" ")[0];
        const text = body.split(" ").slice(1).join(" ");

        if (command === '!menu') require('./commands/menu')(sock, from, m);
        // Call other modules
        await require('./commands/group_js')(sock, m, command, text);
    });
}
startVXR();

