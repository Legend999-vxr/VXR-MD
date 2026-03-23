module.exports = async (sock, sender, command, args) => {
    const facts = ["Honey never spoils.", "Octopuses have three hearts."];
    const jokes = ["Why did the noob cross the road? To get to the other SNI.", "I'm not lazy, I'm on battery saver mode."];

    switch (command) {
        case 'fact':
            await sock.sendMessage(sender, { text: `✨ *VXR FACT:* ${facts[Math.floor(Math.random() * facts.length)]}` });
            break;
        case 'joke':
            await sock.sendMessage(sender, { text: `😂 *VXR JOKE:* ${jokes[Math.floor(Math.random() * jokes.length)]}` });
            break;
        case 'truth':
            await sock.sendMessage(sender, { text: "🔥 *TRUTH:* Have you ever shared a working config without giving credit?" });
            break;
        case 'lie':
            await sock.sendMessage(sender, { text: "🤥 *VXR LIE:* I'm actually a human typing this from the Northern Cape." });
            break;
    }
};


