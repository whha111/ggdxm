// Test script to verify Gemini API configuration
const fs = require('fs');

// Load environment variables
try {
  const envContent = fs.readFileSync('.env', 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join('=').trim();
      }
    }
  });
  console.log('✅ Environment variables loaded\n');
} catch (e) {
  console.log('❌ No .env file found\n');
  process.exit(1);
}

const apiKey = process.env.AI_API_KEY;
const apiEndpoint = process.env.API_ENDPOINT || 'https://api.openai.com/v1/chat/completions';
const modelName = process.env.MODEL_NAME || 'gemini-2.5-pro-preview-p';

console.log('📋 Current Configuration:');
console.log(`  API Endpoint: ${apiEndpoint}`);
console.log(`  Model: ${modelName}`);
console.log(`  API Key: ${apiKey.substring(0, 10)}...${apiKey.slice(-5)}\n`);

console.log('🧪 Testing API connection...\n');

// Test API call
fetch(apiEndpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    model: modelName,
    messages: [
      {
        role: 'user',
        content: 'Say "API test successful" in Chinese'
      }
    ],
    max_tokens: 50,
    stream: false
  })
})
.then(async response => {
  console.log(`📡 Response Status: ${response.status} ${response.statusText}\n`);
  
  if (!response.ok) {
    const errorText = await response.text();
    console.log('❌ API Error:');
    console.log(errorText);
    console.log('\n💡 Suggestions:');
    console.log('1. Verify your API key is correct');
    console.log('2. Check if the API endpoint matches your service provider');
    console.log('3. Try alternative endpoints:');
    console.log('   - https://api.gptsapi.net/v1/chat/completions');
    console.log('   - https://api.closeai-proxy.xyz/v1/chat/completions');
    console.log('   - https://api.openai-hk.com/v1/chat/completions');
    process.exit(1);
  }
  
  const data = await response.json();
  console.log('✅ API Test Successful!');
  console.log('📝 Response:');
  console.log(JSON.stringify(data, null, 2));
  console.log('\n🎉 Your API is configured correctly!');
})
.catch(error => {
  console.log('❌ Connection Error:');
  console.log(error.message);
  console.log('\n💡 Please check your network connection and API endpoint');
  process.exit(1);
});
