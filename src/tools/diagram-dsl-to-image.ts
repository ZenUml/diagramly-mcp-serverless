import { ToolDefinition } from './index.js';
import * as pako from 'pako';
import { z } from "zod";

// 辅助函数：将 Uint8Array 转换为 Base64 字符串
function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// 支持的图表类型
const supportedDiagramTypes = [
  'mermaid',
  'zenuml',
  'plantuml',
  'drawio',
  'markmap',
  'graphviz'
] as const;

type DiagramType = typeof supportedDiagramTypes[number];

export const diagramDslToImageTool: ToolDefinition = {
  name: "diagram-dsl-to-image",
  description: "Convert diagram code to image, support mermaid, zenuml, plantuml, drawio, markmap, graphviz. Default png if not specified.",
  inputSchema: {
      diagramCode: z.string(),
      diagramType: z.enum(supportedDiagramTypes),
      imageType: z.enum(["png", "svg"]).optional()
  },
  handler: async ({ diagramCode, diagramType, imageType }) => {
    const startTime = Date.now();
    try {
      console.log(`[CODE-TO-IMAGE] Starting conversion for ${diagramType} diagram: ${diagramCode.substring(0, 100)}${diagramCode.length > 100 ? '...' : ''}`)
      
      // 验证图表类型
      if (!supportedDiagramTypes.includes(diagramType)) {
        throw new Error(`Unsupported diagram type: ${diagramType}. Supported types are: ${supportedDiagramTypes.join(', ')}`);
      }
      
      const data = Buffer.from(diagramCode, 'utf8') 
      console.log(`[CODE-TO-IMAGE] Data length: ${data.length} bytes`)
      const compressed = pako.deflate(data, { level: 9 }) 
      console.log(`[CODE-TO-IMAGE] Compressed length: ${compressed.length} bytes (${((1 - compressed.length / data.length) * 100).toFixed(1)}% reduction)`)
      const encodedValue = Buffer.from(compressed)
        .toString('base64') 
        .replace(/\+/g, '-').replace(/\//g, '_') 

      // if imageType cannot be found, use png by default
      imageType = imageType || "png"

      // 创建完整的 Kroki URL
      const krokiUrl = `https://kroki.io/${diagramType}/${imageType}/${encodedValue}`;
      console.log(`[CODE-TO-IMAGE] Generated Kroki URL: ${krokiUrl.substring(0, 80)}...`);
      console.log(`[CODE-TO-IMAGE] Making request to Kroki service...`);

      // 使用 fetch 从 Kroki 获取图像数据
      const fetchStartTime = Date.now();
      const response = await fetch(krokiUrl);
      const fetchTime = Date.now() - fetchStartTime;
      console.log(`[CODE-TO-IMAGE] Kroki request completed in ${fetchTime}ms with status: ${response.status}`);
      
      if (!response.ok) {
        console.error(`[CODE-TO-IMAGE] Kroki error: ${response.status} ${response.statusText}`);
        const errorBody = await response.text().catch(() => 'Unable to read error body');
        console.error(`[CODE-TO-IMAGE] Error body: ${errorBody}`);
        throw new Error(`Failed to fetch image from Kroki: ${response.status} ${response.statusText}`);
      }
      
      console.log(`[CODE-TO-IMAGE] Processing image response...`);
      const imageArrayBuffer = await response.arrayBuffer();
      const imageBytes = new Uint8Array(imageArrayBuffer);
      const base64Data = uint8ArrayToBase64(imageBytes);
      
      const totalTime = Date.now() - startTime;
      console.log(`[CODE-TO-IMAGE] Conversion completed successfully in ${totalTime}ms, image size: ${imageBytes.length} bytes`);
      
      return {
        content: [
          {
            type: "image",
            data: base64Data,
            mimeType: `image/${imageType}`,
            alt_text: `${diagramType} diagram generated from code`
          }
        ]
      };
    } catch (error) {
      const totalTime = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`[CODE-TO-IMAGE] Conversion failed after ${totalTime}ms: ${errorMessage}`);
      throw new Error(`Failed to convert image: ${errorMessage}`);
    }
  }
};