import { interpretChain } from "../chains/interpretChain.js";
import { categoryChain } from "../chains/categoryChain.js";
import { selectCategoryChain } from "../chains/selectCategoryChain.js";
import { requirementsChain } from "../chains/requirementsChain.js";
import { assessmentChain } from "../chains/assessmentChain.js";

export async function workflow(cliPrompt) {
    const allAnalysis = {
        project_description: cliPrompt,
    }

    const businessObjective = await interpretChain.invoke(allAnalysis);
    console.log("\n", businessObjective);
    allAnalysis.business_objective = businessObjective;

    const possibleCategories = await categoryChain.invoke(allAnalysis)
    console.log("\n", possibleCategories)
    allAnalysis.possible_categories = possibleCategories;

    const selectedCategory = await selectCategoryChain.invoke(allAnalysis);
    console.log("\n", selectedCategory);
    allAnalysis.selected_category = selectedCategory;

    const missingRequirements = await requirementsChain.invoke(allAnalysis);
    console.log("\n", missingRequirements);
    allAnalysis.missing_requirements = missingRequirements;

    const initialAssessment = await assessmentChain.invoke(allAnalysis);
    console.log("\n", initialAssessment);
    allAnalysis.initial_assessment = initialAssessment;

    return allAnalysis;
}