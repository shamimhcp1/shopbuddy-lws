// node --env-file=.env.local scripts/stream.mjs

import { streamText } from "ai";
import { google } from "@ai-sdk/google";

const result = await streamText({
  model: google("gemini-3.5-flash-lite"),
  prompt:
    "I'm new to indoor plant. Write a detailed guide to have a plant in my desk, easy to take care, with how to take care guide.",
});

for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
