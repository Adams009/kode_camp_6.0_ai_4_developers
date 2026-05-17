import dotenv from "dotenv";
dotenv.config();


const apiEndpoint = "https://openrouter.ai/api/v1/chat/completions";

const apiCall = async (prompt) => {
  const response = await fetch(apiEndpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.MODEL_NAME,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });
    const data = await response.json();
    return data.choices[0].message.content;
};

const apiResponse = await apiCall("What is the capital of France?");
console.log(apiResponse)
