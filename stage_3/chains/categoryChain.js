import {llm} from "../model/model.js"
import { parser } from "../parser/parser.js";
import { categoryPrompt } from "../prompts/categoryPrompt.js";

export const categoryChain = categoryPrompt
    .pipe(llm)
    .pipe(parser)