import { Bot } from "grammy";
import { config } from "./config.js";
import { translateMessage } from "./translator.js";

const bot = new Bot(config.telegramBotToken);

bot.command("start", (ctx) =>
  ctx.reply(
    "Привет! Я бот-переводчик 🇷🇺↔🇹🇷\n" +
      "Пишите на русском — переведу на турецкий.\n" +
      "Türkçe yazın — Rusçaya çevireceğim.\n\n" +
      "Merhaba! Ben çevirmen botuyum 🇷🇺↔🇹🇷\n" +
      "Rusça yazın — Türkçeye çevireceğim.\n" +
      "Türkçe yazın — Rusçaya çevireceğim."
  )
);

bot.on("message:text", async (ctx) => {
  if (ctx.message.text.startsWith("/")) return;

  const result = await translateMessage(ctx.message.text);
  if (!result) return;

  await ctx.reply(result.translatedText, {
    reply_parameters: { message_id: ctx.message.message_id },
  });
});

bot.catch((err) => {
  console.error("Bot error:", err);
});

bot.start({
  onStart: () => console.log("Bot is running"),
});
