const TelegramBot = require('node-telegram-bot-api');
const util = require('minecraft-server-util');

// يقرأ التوكن تلقائياً من Render
const token = process.env.TELEGRAM_BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

// يقرأ الآي بي تلقائياً من Render
const serverIp = process.env.ATERNO_IP; 
const serverPort = 25565; // البورت التلقائي، غيره لو عندك بورت خاص

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "أهلاً بك! استخدم أمر /status لمعرفة حالة السيرفر.");
});

bot.onText(/\/status/, async (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, "⏳ جاري فحص حالة السيرفر...");

    try {
        const result = await util.status(serverIp, serverPort, { timeout: 5000, enableSRV: true });

        let response = '🟢 السيرفر شغال \n';
        response += `👥 اللاعبين المتواجدين حالياً: ${result.players.online}/${result.players.max}\n`;
        response += `📝 الإصدار: ${result.version.name}\n`;

        if (result.players.sample && result.players.sample.length > 0) {
            response += '\n🎮 المتواجدين حالياً:\n';
            result.players.sample.forEach(p => {
                response += `- ${p.name}\n`;
            });
        }

        bot.sendMessage(chatId, response);
    } catch (error) {
        bot.sendMessage(chatId, "🔴 السيرفر طافي حالياً أو غير قادر على الاتصال به.");
    }
});
