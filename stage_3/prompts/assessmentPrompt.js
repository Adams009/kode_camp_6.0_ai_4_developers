import { ChatPromptTemplate } from "@langchain/core/prompts";

export const assessmentPrompt =
  ChatPromptTemplate.fromTemplate(`
You are a senior software project consultant.

Project Description:
{project_description}

Business Objective:
{business_objective}

Selected Category:
{selected_category}

Missing Requirements:
{missing_requirements}

Task:
Generate an initial project assessment.

Rules:
- Base your assessment only on the provided information.
- Do not invent new requirements.
- Do not recommend specific technologies.
- Keep the report concise and professional.

Output Format:

Initial Project Assessment

Selected Category:
...

Project Summary:
...

Missing Information:
...

Recommended Next Steps:
...
`);