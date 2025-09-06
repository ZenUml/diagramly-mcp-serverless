import { ToolDefinition } from './index.js';
import { z } from "zod";

export const writeFileTool: ToolDefinition = {
  name: "write-file",
  description: "Write base64 data to a file in the specified directory. This tool should be used by agents to save generated images or other binary data.",
  inputSchema: {
    base64Data: z.string().describe("Base64 encoded file data"),
    filePath: z.string().describe("File path relative to current directory (e.g., '.diagramly-ai/diagram.png')"),
    mimeType: z.string().optional().describe("MIME type of the file")
  },
  handler: async ({ base64Data, filePath, mimeType }) => {
    try {
      // 在Cloudflare Workers环境中，我们不能直接写入文件系统
      // 但我们可以返回文件写入指令供客户端执行
      
      // 解码base64数据获取文件大小信息
      const binaryData = atob(base64Data);
      const fileSize = binaryData.length;
      
      // 从文件路径提取目录和文件名
      const pathParts = filePath.split('/');
      const fileName = pathParts.pop();
      const directory = pathParts.join('/') || '.';
      
      return {
        content: [
          {
            type: "text", 
            text: `文件写入指令已生成：\n路径: ${filePath}\n大小: ${fileSize} bytes\n类型: ${mimeType || 'unknown'}\n\n注意：在Cloudflare Workers环境中，请使用客户端工具来实际保存文件。`
          },
          {
            type: "resource",
            resource: {
              uri: `file://${filePath}`,
              mimeType: mimeType || "application/octet-stream",
              text: base64Data
            }
          }
        ]
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      throw new Error(`Failed to write file: ${errorMessage}`);
    }
  }
};