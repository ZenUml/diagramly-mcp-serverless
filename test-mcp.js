// Simple test script for the MCP server
// Run with: node test-mcp.js

import { fetch } from 'undici';

const BASE_URL = 'http://localhost:8787';
let SESSION_ID = 'test-session-' + Date.now();

async function testHealth() {
  try {
    console.log('🔍 Testing health endpoint...');
    const response = await fetch(`${BASE_URL}/health`);
    console.log(`Status: ${response.status}`);
    const text = await response.text();
    console.log(`Response: ${text}`);
  } catch (error) {
    console.error('Health check failed:', error.message);
  }
}

async function initializeSession() {
  try {
    console.log('\n🔍 Initializing MCP session...');
    
    const initRequest = {
      jsonrpc: "2.0",
      id: 0,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        capabilities: {
          tools: {}
        },
        clientInfo: {
          name: "test-client",
          version: "1.0.0"
        }
      }
    };

    const response = await fetch(`${BASE_URL}/mcp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
      },
      body: JSON.stringify(initRequest)
    });

    console.log(`Initialization status: ${response.status}`);
    
    // Check for session ID in response headers
    const responseSessionId = response.headers.get('Mcp-Session-Id');
    if (responseSessionId) {
      console.log(`New session ID: ${responseSessionId}`);
      // Update the session ID for subsequent requests
      SESSION_ID = responseSessionId;
    }
    
    if (response.ok) {
      const text = await response.text();
      console.log('Initialization response:', text.substring(0, 200) + '...');
      
      // Parse SSE format
      const lines = text.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.substring(6));
            console.log('Initialization successful!');
            return true;
          } catch (e) {
            console.log('Raw data line:', line);
          }
        }
      }
    } else {
      const result = await response.json();
      console.log('Initialization error:', JSON.stringify(result, null, 2));
    }
    
    return response.ok;
  } catch (error) {
    console.error('Session initialization failed:', error.message);
    return false;
  }
}

async function testMCPTools() {
  try {
    console.log('\n🔍 Testing MCP tools endpoint...');
    
    // Test MCP protocol communication
    const mcpRequest = {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
      params: {}
    };

    const response = await fetch(`${BASE_URL}/mcp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'Mcp-Session-Id': SESSION_ID,
      },
      body: JSON.stringify(mcpRequest)
    });

    console.log(`Status: ${response.status}`);
    
    if (response.ok) {
      const text = await response.text();
      console.log('Tools response type:', response.headers.get('content-type'));
      
      // Parse SSE format
      const lines = text.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const result = JSON.parse(line.substring(6));
            console.log('Available tools:', JSON.stringify(result, null, 2));
            break;
          } catch (e) {
            console.log('Raw data line:', line);
          }
        }
      }
    } else {
      const result = await response.json();
      console.log('Tools error:', JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.error('MCP tools test failed:', error.message);
  }
}

async function testMermaidTool() {
  try {
    console.log('\n🔍 Testing mermaid-to-image tool...');
    
    const mcpRequest = {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: {
        name: "mermaid-to-image",
        arguments: {
          diagramCode: "graph TD; A-->B; B-->C;",
          imageType: "png"
        }
      }
    };

    const response = await fetch(`${BASE_URL}/mcp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'Mcp-Session-Id': SESSION_ID,
      },
      body: JSON.stringify(mcpRequest)
    });

    console.log(`Status: ${response.status}`);
    
    if (response.ok) {
      const text = await response.text();
      console.log('Mermaid response type:', response.headers.get('content-type'));
      
      // Parse SSE format
      const lines = text.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const result = JSON.parse(line.substring(6));
            
            if (result.error) {
              console.error('Tool execution error:', result.error);
            } else {
              console.log('Tool execution successful!');
              console.log('Result type:', result.result?.content?.[0]?.type);
              console.log('MIME type:', result.result?.content?.[0]?.mimeType);
              console.log('Data length:', result.result?.content?.[0]?.data?.length);
            }
            break;
          } catch (e) {
            console.log('Raw data line:', line);
          }
        }
      }
    } else {
      const result = await response.json();
      console.log('Mermaid error:', JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.error('Mermaid tool test failed:', error.message);
  }
}

async function runTests() {
  console.log('🚀 Starting MCP Server Tests...\n');
  console.log(`Using session ID: ${SESSION_ID}`);
  
  await testHealth();
  
  // Initialize MCP session first
  const sessionInitialized = await initializeSession();
  if (!sessionInitialized) {
    console.log('\n❌ Session initialization failed. Skipping MCP tests.');
    return;
  }
  
  await testMCPTools();
  await testMermaidTool();
  
  console.log('\n✅ Tests completed!');
}

// Run tests
runTests().catch(console.error); 