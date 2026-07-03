import {llm} from "../model/model.js"
import { parser } from "../parser/parser.js";
import { requirementsPrompt } from "../prompts/requirementsPrompt.js";

export const requirementsChain = requirementsPrompt
    .pipe(llm)
    .pipe(parser)