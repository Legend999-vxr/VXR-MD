const fun = require('./commands/fun');
const group = require('./commands/group');
const download = require('./commands/download');

sock.ev.on("messages.upsert", async (m) => {
    const msg = m.messages[0];
    const body = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
    const command = body.toLowerCase().split(" ")[0].replace("!", "");
    const args = body.split(" ").slice(1);
    const sender = msg.key.remoteJid;

    // Sharp Execution: The bot tries every module
    await fun(sock, sender, command, args);
    await group(sock, sender, command, args, msg);
    await download(sock, sender, command, args);
});

