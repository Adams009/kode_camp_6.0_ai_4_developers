import axios from "axios";
import env from "../config/env.js";

export async function generateAnswer(context, question) {
  if (!question || !question.trim()) {
    throw new Error("Question cannot be empty");
  }

  if (!env.geminiApiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const prompt = `
You are a helpful question-answering assistant.

Answer the user's question using the provided context.

Rules:
- Use the context as the primary source of information.
- Do not invent information that is not supported by the context.
- If the answer cannot be found in the context, say that the information is not available in the provided documents.
- Give a clear and concise answer.

Context:
${context}

Question:
${question}
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${env.llmModel}:generateContent`;

  const response = await axios.post(
    url,
    {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    },
    {
      params: {
        key: env.geminiApiKey,
      },

      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  const answer = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!answer) {
    throw new Error("Gemini returned an empty response");
  }

  return answer;
}
