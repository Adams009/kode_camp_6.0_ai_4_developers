import dotenv from "dotenv";
dotenv.config();

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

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

const cliPrompt = process.argv.slice(2).join(" ");
if (!cliPrompt) {
  console.log(`\n you can send your prompt as an argument when running the script \n\n for example: node main.js What is the capital of France?`);
  console.log(`\n Or you can choose to enter a prompt in the terminal.\n\n`);

  const answer = await rl.question("Do you want to use the terminal to send a prompt? Yes/No: ");
  if (answer.toLowerCase() === "yes") {
    const userPrompt = await rl.question("Enter your prompt: ");
    const aiResponse = await apiCall(userPrompt);
    console.log(`\n ${aiResponse}`);
  } else {
    const aiResponse = await apiCall("What is the capital of France?");
    console.log(`\n ${aiResponse}`);
  }
} else {
  const aiResponse = await apiCall(cliPrompt);
  console.log(`\n ${aiResponse}`);
}

// const answer = await rl.question("Do you want to use the terminal to send a prompt? Yes/No: ");

// if (answer.toLowerCase() === "yes") {
//   const userPrompt = await rl.question("Enter your prompt: ");
//   const aiResponse = await apiCall(userPrompt);

//   console.log(`\n ${aiResponse}`);
// } else {
//   const aiResponse = await apiCall("What is the capital of France?");
//   console.log(`\n ${aiResponse}`);
// }

rl.close()