import { ChatPromptTemplate } from "@langchain/core/prompts";

export const interpretPrompt = ChatPromptTemplate.fromTemplate(`
You are an experienced software business analyst.

Project Description:
{project_description}

Task:
Read the client's project description and identify the primary business objective.

Rules:
- Focus only on the business objective.
- Do not classify the project.
- Do not identify missing requirements.
- Do not recommend technologies.
- Do not make assumptions beyond the provided description.

Output Format:

Business Objective:
<summary>
`);