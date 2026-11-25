// node --env-file=.env.local scripts/ask.mjs

import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const result = await generateText({
  model: google("gemini-3.5-flash-lite"),
  instructions:
    "You are ShopBuddy, the friendly support assistant for Gadget Hub, a small online gadget shop. Keep your answers short and helpful.",
  prompt: "What can you help me with?",
});

console.log(result.text);
console.log(result.usage);
