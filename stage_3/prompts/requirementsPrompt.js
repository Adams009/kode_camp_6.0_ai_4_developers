import { ChatPromptTemplate } from "@langchain/core/prompts";

export const requirementsPrompt =
  ChatPromptTemplate.fromTemplate(`
You are an experienced software requirements analyst.

Project Description:
{project_description}

Business Objective:
{business_objective}

Selected Category:
{selected_category}

Task:
Identify important implementation details that are missing from the client's description.

Check for:

- Target users
- Platform (Web, Mobile, Desktop, API)
- Authentication requirements
- Integration requirements
- Data storage requirements
- Performance and scalability requirements

Rules:

- Do not invent requirements.
- Do not recommend technologies.
- Only identify missing information.
- Do not make assumptions.

Output Format:

Missing Requirements:

- Target Users:
...

- Platform:
...

- Authentication:
...

- Integrations:
...

- Data Storage:
...

- Performance & Scalability:
...
`);