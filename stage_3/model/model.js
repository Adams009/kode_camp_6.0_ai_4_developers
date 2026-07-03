import {config} from "dotenv";
config();

import { ChatOpenAI } from "@langchain/openai";

const apiKey = process.env.OPENROUTER_API_KEY;
const modelName = process.env.MODEL_NAME;
const baseURL = process.env.BASE_URL;

export const llm = new ChatOpenAI({
  apiKey: apiKey,
  model: modelName,
  temperature: 0.5,
  maxTokens: 2000,
  configuration: {
    baseURL: baseURL,
  },
});