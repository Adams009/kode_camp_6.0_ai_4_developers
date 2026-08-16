import { generateEmbedding } from "./embedding.js";

import { initializeChroma, searchChunks } from "./chroma.js";

import { generateAnswer } from "./gemini.js";

export async function answerQuestion(question) {
  // 1. Convert question into embedding

  const queryEmbedding = await generateEmbedding(question);

  // 2. Get Chroma collection

  const collection = await initializeChroma();

  // 3. Search for relevant chunks

  const results = await searchChunks(collection, queryEmbedding, 5);

  // 4. Extract documents

  const documents = results.documents?.[0] || [];

  // 5. Make sure we found something

  if (documents.length === 0) {
    return {
      answer:
        "I could not find relevant information in the uploaded documents.",

      sources: [],
    };
  }

  // 6. Combine chunks into context

  const context = documents.join("\n\n");

  // 7. Ask Gemini

  const answer = await generateAnswer(context, question);

  // 8. Return answer + sources

  return {
    answer,

    sources: results.metadatas?.[0] || [],
  };
}
