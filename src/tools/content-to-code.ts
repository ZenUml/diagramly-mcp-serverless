import { ToolDefinition } from './index.js';
import { z } from "zod";
import OpenAI from 'openai';

const model="anthropic/claude-3.5-haiku";
// 初始化 OpenAI 客户端
const openai = new OpenAI({
  apiKey: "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",
  baseURL: 'Https://openrouter.ai/api/v1',
});

export const contentToCodeTool: ToolDefinition = {
  name: "content-to-code",
  //把用户内容转换为最适合的图表DSL，支持ZenuML序列图和Mermaid流程图
  description: "Convert user content to the most suitable diagram code ZenUML sequence diagram or Mermaid diagram ",
  inputSchema: {
      content: z.string()
  },
  handler: async ({ content }) => {
    try {
      // 使用 OpenAI API 分析内容以确定最合适的图表类型
      const diagramType = await analyzeContentWithOpenAI(content);
      
      // 根据分析结果生成相应的代码
      let code = '';
      if (diagramType === 'flowchart') {
        code = await generateMermaidFlowchartWithOpenAI(content);
      } else if (diagramType === 'sequence') {
        code = await generateZenUMLSequenceWithOpenAI(content);
      } else {
        // 如果无法确定类型，提供一个通用的提示
        code = `Please specify the diagram type or provide more structured content.\n\nPossible diagram types:\n1. Flowchart - for process flows, workflows, or hierarchical structures\n2. Sequence diagram - for interactions between entities over time\n\nContent:\n${content}`;
      }
      
      return {
        content: [
          {
            type: "text",
            text: code
          }
        ]
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      throw new Error(`Failed to convert content to code: ${errorMessage}`);
    }
  }
};

// 使用 OpenAI API 分析内容以确定最合适的图表类型
async function analyzeContentWithOpenAI(content: string): Promise<'flowchart' | 'sequence' | 'unknown'> {
  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: 'system',
          content: 'You are an expert in analyzing text content to determine the most suitable diagram type. You should analyze the user\'s content and determine whether it\'s better represented as a flowchart or a sequence diagram. Respond with only one word: "flowchart", "sequence", or "unknown".'
        },
        {
          role: 'user',
          content: `Analyze this content and determine the most suitable diagram type:\n\n${content}`
        }
      ],
      max_tokens: 10,
      temperature: 0.1
    });
    
    const result = response.choices[0]?.message?.content?.trim().toLowerCase();
    
    if (result === 'flowchart' || result === 'sequence') {
      return result;
    }
    
    return 'unknown';
  } catch (error) {
    console.error('Error analyzing content with OpenAI:', error);
    return 'unknown';
  }
}

// 使用 OpenAI API 生成 Mermaid 流程图代码
async function generateMermaidFlowchartWithOpenAI(content: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: 'system',
          content: 'You are an expert in creating Mermaid flowchart diagrams. Your task is to convert the user\'s content into a Mermaid flowchart diagram code. Provide only the Mermaid code without any additional explanations.'
        },
        {
          role: 'user',
          content: `Convert this content to a Mermaid flowchart diagram:\n\n${content}`
        }
      ],
      max_tokens: 1000,
      temperature: 0.3
    });
    
    const mermaidCode = response.choices[0]?.message?.content?.trim();
    
    if (mermaidCode) {
      return `\`\`\`mermaid\n${mermaidCode}\n\`\`\``;
    }
    
    return `\`\`\`mermaid\n// Failed to generate flowchart code\n\`\`\``;
  } catch (error) {
    console.error('Error generating Mermaid flowchart with OpenAI:', error);
    return `\`\`\`mermaid\n// Error generating flowchart code\n\`\`\``;
  }
}

// 使用 OpenAI API 生成 ZenUML 序列图代码
async function generateZenUMLSequenceWithOpenAI(content: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: 'system',
          content: 'You are an expert in creating ZenUML sequence diagrams. Your task is to convert the user\'s content into a ZenUML sequence diagram code. Provide only the ZenUML code without any additional explanations.'
        },
        {
          role: 'user',
          content: `Convert this content to a ZenUML sequence diagram:\n\n${content}`
        }
      ],
      max_tokens: 1000,
      temperature: 0.3
    });
    
    const zenumlCode = response.choices[0]?.message?.content?.trim();
    
    if (zenumlCode) {
      return `\`\`\`zenuml\n${zenumlCode}\n\`\`\``;
    }
    
    return `\`\`\`zenuml\n// Failed to generate sequence diagram code\n\`\`\``;
  } catch (error) {
    console.error('Error generating ZenUML sequence diagram with OpenAI:', error);
    return `\`\`\`zenuml\n// Error generating sequence diagram code\n\`\`\``;
  }
}