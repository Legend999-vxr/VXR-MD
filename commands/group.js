module.exports = async (sock, sender, command, args, msg) => {
    if (!sender.endsWith('@g.us')) return; // Group only

    switch (command) {
        case 'kick':
            const user = msg.message.extendedTextMessage?.contextInfo?.mentionedJid[0];
            if (user) await sock.groupParticipantsUpdate(sender, [user], "remove");
            break;
        case 'kickall':
            const meta = await sock.groupMetadata(sender);
            for (let p of meta.participants) {
                if (!p.admin) await sock.groupParticipantsUpdate(sender, [p.id], "remove");
            }
            break;
        case 'warn':
            await sock.sendMessage(sender, { text: "⚠️ *STRIKE 1:* Follow the VXR Squad rules or get purged." });
            break;
    }
};

