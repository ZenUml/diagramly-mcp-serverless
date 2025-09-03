import { z } from 'zod';
import { PromptDefinition } from './index.js';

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
        text: `
Use the following content to be converted to mermaid code:
----------------following content-----------------------
${content}`
      }
    }]
  })
};