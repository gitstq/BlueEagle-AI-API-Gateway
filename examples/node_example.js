/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * 蓝鹰AI网关 Node.js 示例代码
 *
 * 支持模型：GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro 等
 * 官方网站：https://ahg.codes
 */

import OpenAI from 'openai';

// ============================================
// 配置 | Configuration
// ============================================
const API_KEY = 'YOUR_API_KEY'; // 替换为你的API Key | Replace with your API key
const BASE_URL = 'https://ahg.codes/v1';

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============================================
// 示例1：基础对话 | Basic Chat
// ============================================
async function basicChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle AI Gateway!' },
    ],
    temperature: 0.7,
  });

  console.log('Response:', response.choices[0].message.content);
  console.log('Usage:', response.usage);
  return response;
}

// ============================================
// 示例2：流式输出 | Streaming
// ============================================
async function streamingChat() {
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: 'Write a haiku about artificial intelligence' },
    ],
    stream: true,
  });

  console.log('\n--- Streaming Output ---');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    process.stdout.write(content);
  }
  console.log('\n--- End ---');
}

// ============================================
// 示例3：调用 Claude 模型 | Claude Model
// ============================================
async function claudeChat() {
  const response = await client.chat.completions.create({
    model: 'claude-4-sonnet',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Explain quantum computing in simple terms.' },
    ],
    temperature: 0.7,
  });

  console.log('Claude Response:', response.choices[0].message.content);
  return response;
}

// ============================================
// 示例4：调用 Gemini 模型 | Gemini Model
// ============================================
async function geminiChat() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'What are the latest advances in AI?' },
    ],
    temperature: 0.7,
  });

  console.log('Gemini Response:', response.choices[0].message.content);
  return response;
}

// ============================================
// 示例5：多轮对话 | Multi-turn Conversation
// ============================================
async function multiTurnChat() {
  const messages = [
    { role: 'system', content: 'You are a professional programming assistant.' },
    { role: 'user', content: 'Implement a quicksort algorithm in JavaScript' },
  ];

  // 第一轮 | Round 1
  const response1 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
    temperature: 0.3,
  });
  console.log('Round 1:', response1.choices[0].message.content);

  // 追加助手回复和新的用户消息
  messages.push({ role: 'assistant', content: response1.choices[0].message.content });
  messages.push({ role: 'user', content: 'Can you add detailed comments?' });

  // 第二轮 | Round 2
  const response2 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
    temperature: 0.3,
  });
  console.log('Round 2:', response2.choices[0].message.content);
}

// ============================================
// 示例6：查看可用模型 | List Models
// ============================================
async function listModels() {
  const models = await client.models.list();
  console.log('Available Models:');
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }
}

// ============================================
// 主函数 | Main
// ============================================
async function main() {
  console.log('='.repeat(50));
  console.log('🦅 BlueEagle AI Gateway - Node.js Examples');
  console.log('='.repeat(50));

  // 运行示例（取消注释以运行）
  // await basicChat();
  // await streamingChat();
  // await claudeChat();
  // await geminiChat();
  // await multiTurnChat();
  // await listModels();

  console.log('\n✅ Uncomment the function calls above to run examples');
  console.log('🌐 Official Site: https://ahg.codes');
}

main().catch(console.error);
