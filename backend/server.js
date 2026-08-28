
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// =========================
// GEMINI
// =========================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const geminiResponse = await ai.models.generateContent({
  model: "gemini-3-flash-preview",
  contents: "Explain JavaScript closures in simple terms",
});

console.log("----- GEMINI RESPONSE -----");
console.log(geminiResponse.text);


// =========================
// OPENAI
// =========================

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const openaiResponse = await client.responses.create({
//   model: "gpt-5.6-luna",
//   input: "Explain JavaScript closures in simple terms",
// });

// console.log("----- OPENAI RESPONSE -----");
// console.log(openaiResponse.output_text);
