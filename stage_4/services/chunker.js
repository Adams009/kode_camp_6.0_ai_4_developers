import env from "../config/env.js";

export function semanticChunk(text) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  const chunks = [];

  let currentChunk = [];
  let currentLength = 0;

  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/);

    // Handle very large paragraphs
    if (words.length > env.chunkLength) {
      // Save current chunk first
      if (currentChunk.length > 0) {
        chunks.push(currentChunk.join("\n\n"));

        currentChunk = [];
        currentLength = 0;
      }

      // Split large paragraph
      for (let i = 0; i < words.length; i += env.chunkLength) {
        const chunkWords = words.slice(i, i + env.chunkLength);

        chunks.push(chunkWords.join(" "));
      }

      continue;
    }

    // Add paragraph to current chunk
    if (currentLength + words.length <= env.chunkLength) {
      currentChunk.push(paragraph);

      currentLength += words.length;
    } else {
      // Save current chunk
      if (currentChunk.length > 0) {
        chunks.push(currentChunk.join("\n\n"));
      }

      // Start new chunk
      currentChunk = [paragraph];

      currentLength = words.length;
    }
  }

  // Save remaining chunk
  if (currentChunk.length > 0) {
    chunks.push(currentChunk.join("\n\n"));
  }

  return chunks;
}
