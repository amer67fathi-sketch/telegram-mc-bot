const TelegramBot = require('node-telegram-bot-api');
const util = require('minecraft-server-util');

// حط التوكن حق بوت التيليجرام هنا بين القوسين
const token = 'YOUR_TELEGRAM_BOT_TOKEN';
const bot = new TelegramBot(token, { polling: true });

// معلومات سيرفر ماين كرافت حقك
const serverIp = 'YOUR_ATERNOS_IP'; // اكتب هنا الآي بي حق السيرفر
const serverPort = 25565; // البورت التلقائي، غيره لو عندك بورت خاص

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "أهلاً بك! استخدم أمر /status لمعرفة حالة السيرفر.");
});

bot.onText(/\/status/, async (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, "جاري فحص حالة السيرفر... 🔄");

    try {
        const result = await util.status(serverIp, serverPort, { timeout: 5000, enableSRV: true });
        
        let response = `🟢 السيرفر شغال!\n`;
        response += `👥 اللاعبين المتواجدين: ${result.players.online}/${result.players.max}\n`;
        response += `📝 الإصدار: ${result.version.name}\n`;
        
        if (result.players.sample && result.players.sample.length > 0) {
            response += `🎮 المتواجدين حالياً:\n`;
            result.players.sample.forEach(p => {
                response += `- ${p.name}\n`;
            });
        }
        
        bot.sendMessage(chatId, response);
    } catch (error) {
        bot.sendMessage(chatId, "🔴 السيرفر طافي حالياً أو غير قادر على الاتصال به.");
    }
});
