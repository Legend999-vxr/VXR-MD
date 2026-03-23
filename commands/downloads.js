const axios = require('axios');

module.exports = async (sock, sender, command, args) => {
    if (command === 'tiktok' || command === 'tt') {
        if (!args[0]) return sock.sendMessage(sender, { text: "❌ *Noob Error:* Provide a TikTok link, Boss." });
        
        await sock.sendMessage(sender, { text: "⏳ *VXR-MD:* Stripping watermarks... hold tight." });

        try {
            // Using a high-speed TikWM API
            const response = await axios.get(`https://www.tikwm.com/api/?url=${args[0]}`);
            const data = response.data.data;

            if (!data) throw new Error("Video not found");

            await sock.sendMessage(sender, { 
                video: { url: data.play }, 
                caption: `🎭 *VXR-MD DOWNLOAD*\n\n👤 *Author:* ${data.author.nickname}\n📜 *Title:* ${data.title}\n\n_System: No Watermark Detected_`,
                footer: "VXR SQUAD™"
            });
        } catch (e) {
            await sock.sendMessage(sender, { text: "❌ *System Breach:* Failed to fetch video. The link might be private." });
        }
    }
};

const yts = require('yt-search');

// Inside the same export module logic...
if (command === 'song' || command === 'play') {
    if (!args[0]) return sock.sendMessage(sender, { text: "❌ *Noob Error:* What song am I supposed to find?" });

    await sock.sendMessage(sender, { text: "🛰️ *VXR-MD:* Searching YouTube database..." });

    const search = await yts(args.join(" "));
    const video = search.videos[0];

    if (!video) return sock.sendMessage(sender, { text: "❌ No results found." });

    const infoText = `🎧 *VXR MUSIC HUB*\n\n🎵 *Title:* ${video.title}\n⏱️ *Duration:* ${video.timestamp}\n🔗 *Link:* ${video.url}\n\n_Converting to High-Quality MP3..._`;
    
    await sock.sendMessage(sender, { image: { url: video.thumbnail }, caption: infoText });

    // Note: To send actual Audio, you'll use ytdl-core to stream to a buffer
    // For now, it will provide the search and details!
}

