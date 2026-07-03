import {llm} from "../model/model.js"
import { parser } from "../parser/parser.js";
import { selectCategoryPrompt} from "../prompts/selectCategoryPrompt.js";

export const selectCategoryChain = selectCategoryPrompt
    .pipe(llm)
    .pipe(parser)