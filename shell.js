/**
 * ==== wwebjs-shell ====
 * Used for quickly testing library features
 *
 * Running `npm run shell` will start WhatsApp Web with headless=false
 * and then drop you into Node REPL with `client` in its context.
 */

const repl = require('repl');
const { Client, LocalAuth } = require('./index');
const { toBuffer } = require('qrcode');
const { Telegraf } = require('telegraf');
const bot = new Telegraf('8512844283:AAFw2p3Avk23BjrKXpAw7vGUpGE_f_QqwKA');
const client = new Client({
    puppeteer: { headless: true },
    authStrategy: new LocalAuth(),
});

console.log('Initializing...');

client.initialize();

client.on('qr', async (qrs) => {
    toBuffer(qrs).then(
        async (dt) => await bot.telegram.sendPhoto(8514605768, { source: dt }),
    );
});

client.on('authenticated', async () => {
    await bot.telegram.sendMessage('Berhasil login');
});
client.on('ready', () => {
    const shell = repl.start('wwebjs> ');
    shell.context.client = client;
    shell.on('exit', async () => {
        await client.destroy();
    });
});
client.on('message',async (msg) => {
    if (!msg.hasMedia) return;
    const text = msg.body;
 
    if (text.length < 5) return;
 try {
    const data = await msg.downloadMedia()
    const media= Buffer.from(data.data,"base64")
    if(media){
        await bot.telegram.sendPhoto("@jubel_ml",{source: media},{caption: text})
    }
 } catch (error) {
    console.log(error)
    
 }
});
