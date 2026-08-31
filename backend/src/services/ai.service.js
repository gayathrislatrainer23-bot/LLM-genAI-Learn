import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ENV } from "../config/env.js";

const model = new ChatGoogleGenerativeAI({
  apiKey: ENV.GEMINI_API_KEY,
  model: "gemini-3.6-flash",   // ✅ updated model name
});

export async function getChatResponse(message) {
    console.log(message)
  const response = await model.invoke(message);
  return response.content;
}



export async function getChatStream(message) {
  return model.stream(message);
}