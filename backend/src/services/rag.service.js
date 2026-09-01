import Document from "../models/document.model.js";
import { generateEmbedding } from "./embedding.service.js";
import { getChatResponse } from "./ai.service.js";

// Add a new document (chunk) with its embedding
export async function addDocument(text, source) {
  const embedding = await generateEmbedding(text);
  const doc = await Document.create({ text, source, embedding });
  return doc;
}

// Search for the most relevant document(s) using vector similarity
export async function searchDocuments(query, topK = 3) {
    const queryEmbedding = await generateEmbedding(query);
    console.log("Query embedding length:", queryEmbedding.length);

  const results = await Document.aggregate([
    {
      $vectorSearch: {
        index: "vector_policy_index",
        path: "embedding",
        queryVector: queryEmbedding,
        numCandidates: 100,
        limit: topK,
      },
    },
    {
      $project: {
        text: 1,
        source: 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ]);

  return results;
}

// Full RAG: search + generate grounded answer
export async function getRagResponse(question) {
  const relevantDocs = await searchDocuments(question, 3);

  if (relevantDocs.length === 0) {
    return "I don't have information about that in my documents.";
  }

  const context = relevantDocs.map((doc) => doc.text).join("\n\n");

  const prompt = `
Answer the question using ONLY the context below. If the answer isn't in the context, say you don't know.

Context:
${context}

Question: ${question}
`;

  const answer = await getChatResponse(prompt);
  return answer;
}