import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ENV } from "../config/env.js";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  apiKey: ENV.GEMINI_API_KEY,
  model: "gemini-3.6-flash",   // ✅ updated model name
});

export async function getChatResponse(message) {
    console.log(message)
  const response = await model.invoke(message);
  return response.content;
}

// STREAM

export async function getChatStream(message) {
  return model.stream(message);
}


// RAG
const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: ENV.GEMINI_API_KEY,
  model: "text-embedding-004",
});

export async function generateEmbedding(text) {
  const result = await embeddings.embedQuery(text);
  return result; // returns an array of numbers
}