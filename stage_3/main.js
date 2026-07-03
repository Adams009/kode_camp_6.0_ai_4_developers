import { workflow } from "./workflow/workflow.js";

const cliPrompt = process.argv.slice(2).join(" ");
if (!cliPrompt) {
  console.error("Please provide a project description as a command-line argument.");
  const exampleUsage = `Example usage:
  node main.js "Develop a mobile application for online banking that allows users to check their account balance, transfer funds, and pay bills securely."
  `;
  console.log(exampleUsage);
  process.exit(1);
}

const analysisResult = await workflow(cliPrompt);
console.log("\nFinal Analysis Result:");
console.log(analysisResult);