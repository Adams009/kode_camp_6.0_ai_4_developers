import { ChatPromptTemplate } from "@langchain/core/prompts";

export const selectCategoryPrompt =
  ChatPromptTemplate.fromTemplate(`
You are an experienced software business analyst.

Project Description:
{project_description}

Business Objective:
{business_objective}

Possible Categories:
{possible_categories}

Task:
Select the single most appropriate category for this project.

Rules:
- Choose only one category.
- Select only from the provided categories.
- Do not invent new categories.
- Do not explain your reasoning.
- Do not identify missing requirements.

Output Format:

Selected Category:
<Category Name>
`);