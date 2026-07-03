import {llm} from "../model/model.js"
import { parser } from "../parser/parser.js";
import { assessmentPrompt } from "../prompts/assessmentPrompt.js";

export const assessmentChain = assessmentPrompt
    .pipe(llm)
    .pipe(parser)