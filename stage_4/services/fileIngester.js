import { loadDocument } from "./documentLoader.js";

import { semanticChunk } from "./chunker.js";

import { generateEmbedding } from "./embedding.js";

import { initializeChroma, addChunks } from "./chroma.js";

export async function ingestDocument(filePath, originalName) {
  // 1. Load document

  const text = await loadDocument(filePath);

  // 2. Make chunks

  const chunks = semanticChunk(text);

  if (chunks.length === 0) {
    throw new Error("Document contains no usable text");
  }

  // 3. Generate embeddings

  const embeddings = [];

  for (const chunk of chunks) {
    const embedding = await generateEmbedding(chunk);

    embeddings.push(embedding);
  }

  // 4. Get Chroma collection

  const collection = await initializeChroma();

  // 5. Create metadata

  const metadata = chunks.map((_, index) => ({
    source: originalName,
    chunkIndex: index,
  }));

  // 6. Store everything

  await addChunks(collection, chunks, embeddings, metadata);

  // 7. Return useful information

  return {
    file: originalName,

    chunks: chunks.length,
  };
}
