module.exports = async (sock, m, command, text) => {
    const from = m.key.remoteJid;
    if (!from.endsWith('@g.us')) return;
    const target = m.message.extendedTextMessage?.contextInfo?.participant;

    switch (command) {
        case '!kick':
            if (target) await sock.groupParticipantsUpdate(from, [target], "remove");
            break;
        case '!warn':
            await sock.sendMessage(from, { text: `⚠️ User @${target?.split('@')[0]} has been warned.`, mentions: [target] });
            break;
        case '!tagall':
            const meta = await sock.groupMetadata(from);
            sock.sendMessage(from, { text: `📢 *VXR SQUAD:* ${text}`, mentions: meta.participants.map(a => a.id) });
            break;
    }
};

