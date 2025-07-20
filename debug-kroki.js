// Debug script for Kroki service connectivity
// Run with: node debug-kroki.js

import pako from 'pako';

function uint8ArrayToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return Buffer.from(binary, 'binary').toString('base64');
}

async function testKrokiConnectivity() {
  console.log('🔍 Testing Kroki service connectivity...');
  
  try {
    // Test basic connectivity to Kroki
    const response = await fetch('https://kroki.io/');
    console.log(`✅ Kroki base URL status: ${response.status}`);
  } catch (error) {
    console.error('❌ Kroki base URL failed:', error.message);
    return false;
  }
  
  return true;
}

async function testSimpleDiagram() {
  console.log('\n🔍 Testing simple diagram conversion...');
  
  const simpleDiagram = 'graph TD; A-->B;';
  console.log(`Diagram code: ${simpleDiagram}`);
  
  try {
    // Compress and encode (same as your tool)
    const data = Buffer.from(simpleDiagram, 'utf8');
    console.log(`Data length: ${data.length}`);
    
    const compressed = pako.deflate(data, { level: 9 });
    console.log(`Compressed length: ${compressed.length}`);
    
    const encodedValue = Buffer.from(compressed)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
    
    console.log(`Encoded value: ${encodedValue.substring(0, 50)}...`);
    
    const krokiUrl = `https://kroki.io/mermaid/png/${encodedValue}`;
    console.log(`Kroki URL: ${krokiUrl}`);
    
    // Test with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
    
    console.log('Making request to Kroki...');
    const startTime = Date.now();
    
    const response = await fetch(krokiUrl, {
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    const endTime = Date.now();
    
    console.log(`✅ Response time: ${endTime - startTime}ms`);
    console.log(`Response status: ${response.status}`);
    console.log(`Content-Type: ${response.headers.get('content-type')}`);
    console.log(`Content-Length: ${response.headers.get('content-length')}`);
    
    if (response.ok) {
      const arrayBuffer = await response.arrayBuffer();
      console.log(`✅ Image size: ${arrayBuffer.byteLength} bytes`);
      return true;
    } else {
      console.error(`❌ HTTP Error: ${response.status} ${response.statusText}`);
      const text = await response.text();
      console.error(`Error body: ${text}`);
      return false;
    }
    
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error('❌ Request timed out after 10 seconds');
    } else {
      console.error('❌ Request failed:', error.message);
    }
    return false;
  }
}

async function testComplexDiagram() {
  console.log('\n🔍 Testing complex diagram conversion...');
  
  const complexDiagram = `sequenceDiagram
    participant C as "Customer"
    participant W as "Website"
    participant P as "Payment Gateway"
    participant S as "Shipping Service"

    C->>W: Browse products
    C->>W: Add item to cart
    C->>W: Proceed to checkout
    W->>P: Request payment authorization
    P-->>W: Payment authorized
    W->>S: Request shipping
    S-->>W: Shipping confirmed
    W-->>C: Order confirmation`;
    
  console.log(`Diagram length: ${complexDiagram.length} characters`);
  
  try {
    const data = Buffer.from(complexDiagram, 'utf8');
    const compressed = pako.deflate(data, { level: 9 });
    const encodedValue = Buffer.from(compressed)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
    
    const krokiUrl = `https://kroki.io/mermaid/png/${encodedValue}`;
    
    console.log('Making request to Kroki for complex diagram...');
    const startTime = Date.now();
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    
    const response = await fetch(krokiUrl, {
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    const endTime = Date.now();
    
    console.log(`Response time: ${endTime - startTime}ms`);
    console.log(`Response status: ${response.status}`);
    
    if (response.ok) {
      const arrayBuffer = await response.arrayBuffer();
      console.log(`✅ Complex diagram rendered: ${arrayBuffer.byteLength} bytes`);
      return true;
    } else {
      console.error(`❌ Complex diagram failed: ${response.status} ${response.statusText}`);
      return false;
    }
    
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error('❌ Complex diagram timed out after 15 seconds');
    } else {
      console.error('❌ Complex diagram failed:', error.message);
    }
    return false;
  }
}

async function testMultipleRequests() {
  console.log('\n🔍 Testing multiple concurrent requests...');
  
  const diagram = 'graph LR; X-->Y; Y-->Z;';
  const promises = [];
  
  for (let i = 0; i < 3; i++) {
    promises.push(
      (async (index) => {
        try {
          const data = Buffer.from(`${diagram} %% Request ${index}`, 'utf8');
          const compressed = pako.deflate(data, { level: 9 });
          const encodedValue = Buffer.from(compressed)
            .toString('base64')
            .replace(/\+/g, '-')
            .replace(/\//g, '_');
          
          const krokiUrl = `https://kroki.io/mermaid/png/${encodedValue}`;
          const startTime = Date.now();
          
          const response = await fetch(krokiUrl);
          const endTime = Date.now();
          
          console.log(`Request ${index}: ${response.status} (${endTime - startTime}ms)`);
          return response.ok;
        } catch (error) {
          console.error(`Request ${index} failed:`, error.message);
          return false;
        }
      })(i)
    );
  }
  
  const results = await Promise.all(promises);
  const successCount = results.filter(Boolean).length;
  console.log(`✅ ${successCount}/3 concurrent requests succeeded`);
}

async function runDiagnostics() {
  console.log('🚀 Starting Kroki Diagnostics...\n');
  
  const connectivityOk = await testKrokiConnectivity();
  if (!connectivityOk) {
    console.log('\n❌ Basic connectivity failed. Check your internet connection.');
    return;
  }
  
  await testSimpleDiagram();
  await testComplexDiagram();
  await testMultipleRequests();
  
  console.log('\n📊 Diagnostic Summary:');
  console.log('- If simple diagrams work but complex ones fail: Kroki timeout or resource limits');
  console.log('- If all requests fail: Kroki service down or network issues');
  console.log('- If some requests fail randomly: Kroki load balancing or rate limiting');
  console.log('- If requests are consistently slow: Geographic latency to Kroki servers');
  
  console.log('\n✅ Diagnostics completed!');
}

// Run diagnostics
runDiagnostics().catch(console.error); 