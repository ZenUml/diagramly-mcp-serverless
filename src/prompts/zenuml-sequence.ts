import { z } from 'zod';
import { PromptDefinition } from './index.js';
import { ZENUML_GENERAL_NEW_PROMPT } from './../diagramly-ai/prompts/zenuml-general-prompts.js';

export const zenumlSequencePrompt: PromptDefinition = {
  name: "zenuml-sequence",
  config: {
    title: "ZenuML Sequence Diagram",
    description: "Convert user content to ZenuML sequence diagram in ZenuML code",
    argsSchema: { content: z.string() }
  },
  handler: ({ content }) => ({
    messages: [{
      role: "user",
      content: {
        type: "text",
        text: `${ZENUML_GENERAL_NEW_PROMPT}
Use the following content to be converted to ZenuML sequence diagram code:
--------------------------following content-----------------------
${content}`
      }
    }]
  })
};