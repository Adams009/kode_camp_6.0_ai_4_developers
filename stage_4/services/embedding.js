import axios from "axios";
import env from "../config/env.js";
import { InferenceClient } from "@huggingface/inference";

const hf = new InferenceClient(env.hfApiKey);

export async function generateEmbedding(text) {
  if (!text || !text.trim()) {
    throw new Error("Cannot generate embedding for empty text");
  }

  if (!env.hfApiKey) {
    throw new Error("HF_API_KEY is not configured");
  }

  let data = await hf.featureExtraction({
    model: env.embedModel,
    inputs: text,
  });

  if (Array.isArray(data) && Array.isArray(data[0])) {
    data = data[0];
  }

  if (!Array.isArray(data)) {
    throw new Error("Invalid embedding response from Hugging Face");
  }

  if (data.length !== 384) {
    throw new Error(`Expected 384-dimensional embedding, got ${data.length}`);
  }

  return data;
}
