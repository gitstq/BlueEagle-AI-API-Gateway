#!/bin/bash
# ============================================
# BlueEagle AI Gateway - curl 调用示例
# 蓝鹰AI网关 curl 示例代码
#
# 支持模型：GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro 等
# 官方网站：https://ahg.codes
# ============================================

# 配置 | Configuration
API_KEY="YOUR_API_KEY"  # 替换为你的API Key | Replace with your API key
BASE_URL="https://ahg.codes/v1"

echo "🦅 BlueEagle AI Gateway - curl Examples"
echo "========================================"

# ============================================
# 示例1：基础对话 | Basic Chat (GPT-4o)
# ============================================
echo ""
echo "--- Example 1: Basic Chat (GPT-4o) ---"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

# ============================================
# 示例2：Claude 模型调用 | Claude Model
# ============================================
echo ""
echo "--- Example 2: Claude 4 Sonnet ---"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-4-sonnet",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

# ============================================
# 示例3：Gemini 模型调用 | Gemini Model
# ============================================
echo ""
echo "--- Example 3: Gemini 2.5 Pro ---"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "What are the latest advances in AI?"}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

# ============================================
# 示例4：流式输出 | Streaming
# ============================================
echo ""
echo "--- Example 4: Streaming Output ---"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Count from 1 to 5"}
    ],
    "stream": true
  }'

# ============================================
# 示例5：查看可用模型 | List Models
# ============================================
echo ""
echo ""
echo "--- Example 5: List Available Models ---"
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo ""
echo "✅ 示例运行完毕 | Examples completed"
echo "🌐 官方网站 Official Site: https://ahg.codes"
