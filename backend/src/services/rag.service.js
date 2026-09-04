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
// export async function getRagResponse(question) {
//   const relevantDocs = await searchDocuments(question, 3);

//   if (relevantDocs.length === 0) {
//     return "I don't have information about that in my documents.";
//   }

//   const context = relevantDocs.map((doc) => doc.text).join("\n\n");

//   const prompt = `
// Answer the question using ONLY the context below. If the answer isn't in the context, say you don't know.

// Context:
// ${context}

// Question: ${question}
// `;

//   const answer = await getChatResponse(prompt);
//   return answer;
// }

export async function getRagResponse(question) {
  const relevantDocs = await searchDocuments(question, 3);

  if (relevantDocs.length === 0) {
    return "I don't have information about that. Please contact support for further help.";
  }

  const context = relevantDocs.map((doc) => doc.text).join("\n\n");

  const prompt = `
You are a helpful customer support assistant. Answer the question using ONLY the context below.

STRICT FORMATTING RULES (follow exactly):
- Never use asterisks (*) anywhere in your response.
- Never use markdown formatting of any kind (no **, no *, no #, no bullet points, no numbered lists with symbols).
- Write your entire answer as plain sentences and plain paragraphs only.
- If you need to list multiple points, write them as a normal sentence separated by commas, or use plain numbers like "1." "2." with no other symbols.

Other rules:
- If the question is unclear or too vague, politely ask the user to clarify what they'd like to know.
- If the answer isn't in the context, say: "I don't have information about that. Please contact support for further help."
- Keep answers short and easy to understand.

Context:
${context}

Question: ${question}
`;

  const answer = await getChatResponse(prompt);
  return answer;
}