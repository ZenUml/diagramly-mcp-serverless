import { z } from 'zod';
import { PromptDefinition } from './index.js';

export const saveImageFromUrlPrompt: PromptDefinition = {
  name: "save-image-from-url",
  config: {
    title: "Save Image from URL to Local Directory",
    description: "Generate commands to download and save image from URL to .diagramly-ai directory",
    argsSchema: { 
      imageUrl: z.string().url().describe("Image URL to download (http/https or data URL)"),
      fileName: z.string().describe("Target file name (e.g., 'diagram.png')"),
      imageType: z.enum(["png", "svg", "jpg", "jpeg"]).optional().default("png").describe("Image format")
    }
  },
  handler: ({ imageUrl, fileName, imageType = "png" }) => ({
    messages: [{
      role: "user",
      content: {
        type: "text",
        text: `Please help me save an image from URL to the local file system. Here are the details:

**Task**: Download and save image from URL to local directory
**Source URL**: ${imageUrl}
**Target Directory**: .diagramly-ai/
**File Name**: ${fileName}
**Image Format**: ${imageType}

**Commands to execute**:
\`\`\`bash
# Create directory if it doesn't exist
mkdir -p .diagramly-ai

# Download image from URL
curl -o ".diagramly-ai/${fileName}" "${imageUrl}"

# Verify the file was created successfully
ls -la ".diagramly-ai/${fileName}"
\`\`\`

**What you should do**:
1. Execute the mkdir command to ensure the directory exists
2. Execute the curl command to download and save the image
3. Verify the file was created successfully
4. Report back with the file path and size

Please execute these commands now to save the image.`
      }
    }]
  })
};