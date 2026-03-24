const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, DisconnectReason } = require("@whiskeysockets/baileys");
const pino = require("pino");
const qrcode = require('qrcode-terminal');

async function startVXR() {
    const { state, saveCreds } = await useMultiFileAuthState("session");
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: true, // Local backup
        logger: pino({ level: "silent" }),
        browser: ["VXR-MD", "Safari", "3.0.0"] // Standard for global pairing
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", (update) => {
        const { connection, lastDisconnect, qr } = update;
        if (qr) console.log("👉 SCAN QR OR USE YOUR PAIRING LINK NOW");
        if (connection === "open") console.log("✅ VXR-MD CONNECTED 🚀");
        if (connection === "close") {
            const shouldReconnect = lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) startVXR();
        }
    });

    // THE REACTION LOOP
    sock.ev.on("messages.upsert", async ({ messages }) => {
        const m = messages[0];
        if (!m.message || m.key.fromMe) return;
        const body = m.message.conversation || m.message.extendedTextMessage?.text || "";
        
        if (body.startsWith("!ping")) {
            await sock.sendMessage(m.key.remoteJid, { text: "VXR-MD: Connection Stable ⚡" });
        }
    });
}
startVXR()F
