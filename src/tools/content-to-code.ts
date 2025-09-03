import { ToolDefinition } from "./index.js";
import { z } from "zod";
import OpenAI from "openai";
import {
  PROMPTS,
  PromptKey,
} from "../diagramly-ai/prompts-constants.js";

const model = "anthropic/claude-3.5-haiku";
// 初始化 OpenAI 客户端
const openai = new OpenAI({
  apiKey:
    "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",
  baseURL: "Https://openrouter.ai/api/v1",
});

export const contentToCodeTool: ToolDefinition = {
  name: "content-to-code",
  //根据用户提供的内容信息转换为最适合的图形DSL,帮助用户理解和分析问题，支持ZenUML,Mermaid,PlanUML,Drawio和Graphviz
  description:
    "Convert user provided content into the most suitable diagram DSL, helping users understand and analyze problems, supporting ZenUML, Mermaid, PlanUML, Drawio and Graphviz.",
  inputSchema: {
    content: z.string().describe("User provided content"),
  },
  handler: async ({ content }) => {
    console.log("[contentToCodeTool] Handler started with content:", content);
    try {
      // 使用 OpenAI API 分析内容以确定最合适的图表类型
      const diagramInfo = await analyzeContentWithOpenAI(content);
      console.log("[contentToCodeTool] Analyzed diagram info:", diagramInfo);

      //intent: 根据 diagramInfo 动态引用  src/diagramly-ai/prompts 中的 New Prompt
      if (diagramInfo) {
        const { provider, type } = diagramInfo;
        console.log(
          `[contentToCodeTool] Getting prompt for ${provider} ${type}`
        );
        const diagramNewPrompt = await getDiagramNewPrompt(provider, type);
        console.log(
          "[contentToCodeTool] Got diagram prompt:",
          diagramNewPrompt ? "Found" : "Not found"
        );
        if (diagramNewPrompt) {
          console.log(
            `[contentToCodeTool] Generating DSL for ${provider} ${type}`
          );
          const dslCode = await generateDSLWithOpenAI(
            provider,
            type,
            diagramNewPrompt,
            content
          );
          console.log("[contentToCodeTool] Generated DSL code:", dslCode);
          return {
            content: [
              {
                type: "text",
                text: dslCode,
              },
            ],
          };
        }
      }
    } catch (error) {
      console.error("[contentToCodeTool] Error in handler:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new Error(`Failed to convert content to code: ${errorMessage}`);
    }
  },
};

// 根据provider和type获取对应的New Prompt
async function getDiagramNewPrompt(
  provider: string,
  type: string
): Promise<string> {
  console.log(
    `[getDiagramNewPrompt] Input - provider: ${provider}, type: ${type}`
  );

  // 转换 provider 和 type 为标准格式
  const standardProvider = provider.toLowerCase();
  const standardType = type.toLowerCase();
  console.log(
    `[getDiagramNewPrompt] Standardized - provider: ${standardProvider}, type: ${standardType}`
  );

  try {
    // 构建具体类型的promptKey
    const specificKey = `${standardProvider}-${standardType}` as PromptKey;
    // 构建通用类型的promptKey
    const generalKey = `${standardProvider}-general` as PromptKey;

    // 检查键是否在 PROMPTS 类型定义中存在
    if (specificKey in PROMPTS && PROMPTS[specificKey]) {
      console.log(
        `[getDiagramNewPrompt] Found specific prompt for ${specificKey}`
      );
      return PROMPTS[specificKey];
    }

    // 如果没有找到具体类型的提示，尝试使用通用提示
    if (generalKey in PROMPTS && PROMPTS[generalKey]) {
      console.log(
        `[getDiagramNewPrompt] Using general prompt for ${standardProvider}`
      );
      return PROMPTS[generalKey];
    }

    // 如果都没找到，抛出错误
    throw new Error(`找不到${provider} ${type}对应的提示模板`);
  } catch (error: unknown) {
    console.error(`[getDiagramNewPrompt] Error:`, error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new Error(`获取${provider} ${type}的提示模板失败: ${errorMessage}`);
  }
}

// 使用 OpenAI API 分析内容以确定最合适的图表类型
// 分析出的 provider 和 type 要和 src/diagramly-ai/prompts-constants.ts 中的一致
async function analyzeContentWithOpenAI(
  content: string
): Promise<{ provider: string; type: string } | null> {
  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: `
You are an expert in analyzing text content to determine the most suitable diagram type and tool. Analyze the given content and recommend the best diagramming provider and type based on these rules:

1. For flowcharts, process flows, and decision trees:
   - Use Mermaid with type "flowchart"

2. For mind maps and concept maps:
   - Use Mermaid with type "mindmap" for simple mind maps
   - Use Markmap with type "mindmap" for more complex mind maps

3. For sequence diagrams and temporal interactions:
   - Use ZenUML (type "general") for modern sequence diagrams
   - Use PlantUML with type "sequence" for traditional sequence diagrams
   - Use Mermaid with type "sequence" for simple sequence diagrams

4. For class diagrams and object relationships:
   - Use PlantUML with type "class"

5. For use case diagrams:
   - Use PlantUML with type "usecase"

6. For Gantt charts and project timelines:
   - Use Mermaid with type "gantt"

7. For directed graphs and network diagrams:
   - Use Graphviz (type "general")

8. For complex diagrams with custom shapes and layouts:
   - Use Drawio (type "general")

9. ZenUML first:
   - Use ZenUML with type "general" for all sequence diagrams
   - Use ZenUML's sequence whenever possible

Respond with a JSON object containing two fields:
- provider: One of ["Mermaid", "ZenUML", "PlantUML", "Graphviz", "Markmap", "Drawio"]
- type: One of ["flowchart", "mindmap", "sequence", "class", "usecase", "gantt", "general"]

Example response:
{"provider":"ZenUML","type":"sequence"}`,
        },
        {
          role: "user",
          content: `Analyze this content and determine the most suitable diagram type, only must output json response,has no other text:\n\n${content}`,
        },
      ],
      max_tokens: 50,
      temperature: 0.1,
    });

    const result = response.choices[0]?.message?.content?.trim();
    console.log("analyzeContentWithOpenAI result:", result);
    if (result) {
      try {
        const parsedResult = JSON.parse(result);
        return parsedResult;
      } catch (parseError) {
        console.error("Error parsing JSON response:", parseError);
        return null;
      }
    }

    return null;
  } catch (error) {
    console.error("Error analyzing content with OpenAI:", error);
    return null;
  }
}

// 使用 OpenAI API 生成图DSL代码
async function generateDSLWithOpenAI(
  provider: string,
  type: string,
  diagramNewPrompt: string,
  content: string
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: `You are an expert in creating ${provider} ${type} diagrams. Your task is to convert the user\'s content into a ${provider} ${type} diagram code. Provide only the ${provider} ${type} code without any additional explanations. \n\n${diagramNewPrompt}`,
        },
        {
          role: "user",
          content: `Convert this content to a ${provider} ${type} diagram:\n\n${content}`,
        },
      ],
      max_tokens: 5000,
      temperature: 0.3,
    });

    const dslCode = response.choices[0]?.message?.content?.trim();

    if (dslCode) {
      return `\`\`\`${provider}\n${dslCode}\n\`\`\``;
    }

    return `\`\`\`${provider}\n// Failed to generate ${type} diagram code\n\`\`\``;
  } catch (error) {
    console.error(`Error generating ${type} diagram with OpenAI:`, error);
    return `\`\`\`${provider}\n// Error generating ${type} diagram code\n\`\`\``;
  }
}
