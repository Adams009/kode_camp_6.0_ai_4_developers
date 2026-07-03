import { ChatPromptTemplate } from "@langchain/core/prompts";

export const categoryPrompt = ChatPromptTemplate.fromTemplate(`
You are an experienced software business analyst.

Project Description:
{project_description}

Business Objective:
{business_objective}

Available Categories:

- Web Application
- Mobile Application
- API / Backend Service
- Data Analytics Platform
- AI / Machine Learning System
- E-Commerce Platform
- Enterprise Management System
- System Integration
- DevOps / Infrastructure Automation
- General Software Project

Task:

Suggest one or more categories that could apply to this project.

Rules:

- Suggest only categories from the provided list.
- Do not select the best category.
- Do not explain your reasoning.
- Return only the possible categories.

Output Format:

Possible Categories:
- Category 1
- Category 2
`);