import { ChromaClient } from "chromadb";
import env from "../config/env.js";

const client = new ChromaClient({
  host: env.chromaHost,
  port: Number(env.chromaPort),
});

export async function initializeChroma() {
  const collection = await client.getOrCreateCollection({
    name: "rag_documents",
    embeddingFunction: null,
  });

  return collection;
}

export async function addChunks(collection, chunks, embeddings, metadata) {
  const ids = chunks.map((_, index) => `chunk-${Date.now()}-${index}`);

  await collection.add({
    ids,
    documents: chunks,
    embeddings,
    metadatas: metadata,
  });
}

export async function searchChunks(collection, queryEmbedding, limit = 5) {
  const results = await collection.query({
    queryEmbeddings: [queryEmbedding],
    nResults: limit,
    include: ["documents", "metadatas", "distances"],
  });

  return results;
}
