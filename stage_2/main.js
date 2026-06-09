import dotenv from 'dotenv';
dotenv.config();

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const apiEndpoint = "https://openrouter.ai/api/v1/chat/completions";
const apiKey = process.env.OPENROUTER_API_KEY;
const apiModel = process.env.MODEL_NAME;

const categories = [
    "Account Opening",
    "Billing Issue",
    "Account Access",
    "Transaction Inquiry",
    "Card Services",
    "Account Statement",
    "Loan Inquiry",
    "Account Statement",
    "Loan Inquiry",
    "General Information"
]

const apiCall = async (prompt) => {
    const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: apiModel,
            messages: [
                { role: "user", content: prompt }
            ]
        })
    });

    const data = await response.json();
    return data.choices[0].message.content;
};

async function chainingPrompt(userIssue) {
    const issuePrompt = `You as a bank's support, a customer has contacted you with the following issue: "${userIssue}". Interpret the customer’s intent by giving a concise report.`;
    const issueResponse = await apiCall(issuePrompt);
    console.log(`\n ${issueResponse}\n------------------------------------`);

    const categoryPrompt = `Based on the customer's issue: "${userIssue}", categorize it map and the query to possible categories in the following list: ${categories.join(", ")}. Provide only the categories names as your response.`;
    const categoryResponse = await apiCall(categoryPrompt);
    console.log(`\n ${categoryResponse}\n------------------------------------`);

    const appropriateCategoryPrompt = `Based on the customer's issue: "${userIssue}", and the categories you mapped: ${categoryResponse}, which category does the issue best fit into? Provide only the category name as your response.`;
    const appropriateCategoryResponse = await apiCall(appropriateCategoryPrompt);
    console.log(`\n ${appropriateCategoryResponse}\n------------------------------------`);

    const additionalInfoPrompt = `Based on the customer's issue: "${userIssue}", and the category you identified: ${appropriateCategoryResponse}, what additional information would you need from the customer to assist them better? Extract additional details — Identify any extra information needed to address the request (e.g., transaction date, amount, card type, etc.) or Ask specific questions to gather more information. or Ask to provide any details that would help in resolving the issue. Provide only the additional information or questions as your response.`;
    const additionalInfoResponse = await apiCall(additionalInfoPrompt);
    console.log(`\n ${additionalInfoResponse}\n------------------------------------`);

    const responsePrompt = `Based on the customer's issue: "${userIssue}", the category you identified: ${appropriateCategoryResponse}, and the additional information you requested or extracted: ${additionalInfoResponse}, Generate a short response — Produce a suitable reply to the customer based on the chosen category, provides guidance on next steps, and asks for any necessary information if needed. Provide only the response to the customer as your response.`;
    const response = await apiCall(responsePrompt);
    console.log(`\n ${response}\n------------------------------------`);

}

const cliPrompt = process.argv.slice(2).join(" ");

if (!cliPrompt) {
    console.log(`\n you can send your prompt as an argument when running the script \n\n for example: node main.js my account is having withdrawal issues?`);
    console.log(`\n Or you can choose to enter a prompt in the terminal.\n\n`);
    const answer = await rl.question("Do you want to use the terminal to send a prompt? Yes/No: ");
    if (answer.toLowerCase() === "yes") {
        console.log("\nWelcome to the Bank's Customer Support. Please describe your issue:");
        const userPrompt = await rl.question("\nEnter your issue: ");
        await chainingPrompt(userPrompt);
    } else {
        process.exit(0);
    }
} else {
    console.log(`\nProcessing your issue: "${cliPrompt}"`);
    await chainingPrompt(cliPrompt);
}

rl.close();