import dotenv from "dotenv";

dotenv.config();

export default {
  hfApiKey: process.env.HUGGINGFACE_API_KEY || "",

  embedModel:
    process.env.EMBEDDING_MODEL_NAME ||
    "sentence-transformers/all-MiniLM-L6-v2",

  geminiApiKey: process.env.GEMINI_API_KEY || "",

  llmModel: process.env.LLM_MODEL_NAME || "gemini-2.5-flash",

  chromaHost: process.env.CHROMA_DB_HOST || "localhost",

  chromaPort: process.env.CHROMA_DB_PORT || "8000",

  ragDataDir: process.env.RAG_DATA_DIR || "uploads",

  chunkLength: Number(process.env.CHUNK_LENGTH || 500),

  serverPort: Number(process.env.SERVER_PORT || 3000),
};
