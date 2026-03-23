// File: commands/menu.js
module.exports = async (sock, from, m) => {
    const menuText = `
🔥 *VXR-MD: LIMITED EDITION* 🔥
_Developed by Legend King_

*🛡️ ADMIN & WAR [20]*
!kick, !add, !promote, !demote, !tagall, !hidetag, !link, !setdesc, !warn, !ban, !unban, !block, !unblock, !mute, !lock, !ephemeral

*🎭 STEALTH & PRESENCE [10]*
!typing, !recording, !online, !offline, !autoview, !readall

*🛰️ VPN & TECH [25]*
!sni, !payload, !host, !ip, !dns, !subdomain, !portscan, !whois, !headers, !ping, !speedtest, !myip, !lookup, !v2ray

*📥 DOWNLOADER [25]*
!tt, !ig, !ytmp3, !ytmp4, !fb, !git, !apk, !mediafire, !pin, !twitter, !yts, !play, !video

*🔍 SEARCH & AI [15]*
!gpt, !ask, !google, !lyrics, !wiki, !weather, !crypto, !imdb, !translate, !define

*SYSTEM:* !on, !off, !restart, !status
    `;

    await sock.sendMessage(from, { 
        image: { url: './fire.jpg' }, 
        caption: menuText 
    }, { quoted: m });
};

