import { z } from 'zod';
import { PromptDefinition } from './index.js';
import { MERMAID_FLOWCHART_NEW_PROMPT } from './../diagramly-ai/prompts/mermaid-flowchart-prompts.js';

export const mermaidFlowChartPrompt: PromptDefinition = {
  name: "mermaid-flowchart",
  config: {
    title: "Mermaid Flow Chart",
    description: "Convert user content to mermaid flow chart diagram in mermaid code",
    argsSchema: { content: z.string() }
  },
  handler: ({ content }) => ({
    messages: [{
      role: "user",
      content: {
        type: "text",
        text: `${MERMAID_FLOWCHART_NEW_PROMPT}
Use the following content to be converted to mermaid code:
----------------following content-----------------------
${content}`
      }
    }]
  })
};