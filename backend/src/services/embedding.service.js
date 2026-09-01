import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { ENV } from "../config/env.js";

const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: ENV.GEMINI_API_KEY,
  model: "gemini-embedding-001",
});

export async function generateEmbedding(text) {
  if (!text || !text.trim()) {
    throw new Error("Text is required for embedding");
  }

  const vector = await embeddings.embedQuery(text);

  console.log("Query embedding length:", vector.length);

  return vector;
}