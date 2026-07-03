import {llm} from "../model/model.js"
import { parser } from "../parser/parser.js";
import { interpretPrompt } from "../prompts/interpretPrompt.js";

export const interpretChain = interpretPrompt
  .pipe(llm)
  .pipe(parser);
