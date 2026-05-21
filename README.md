<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**一个API，接入全球所有顶尖大模型**
**One API to Access All Leading AI Models**

[![0.09x Cost](https://img.shields.io/badge/Cost-0.09x-00b894?style=flat-square)](https://ahg.codes)
[![1:1 Recharge](https://img.shields.io/badge/Recharge-1%3A1_Ratio-blue?style=flat-square)](https://ahg.codes)
[![100% Native](https://img.shields.io/badge/API_Pool-100%25_Native_Official-e74c3c?style=flat-square)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/Compatible-OpenAI_Format-9b59b6?style=flat-square)](https://ahg.codes)
[![Free Trial](https://img.shields.io/badge/Trial-Free_Credits-f39c12?style=flat-square)](https://ahg.codes)
[![Official Site](https://img.shields.io/badge/Website-ahg.codes-2ecc71?style=flat-square)](https://ahg.codes)

[🌐 官方网站 Official Site](https://ahg.codes) | [📝 注册试用 Sign Up](https://ahg.codes) | [💬 联系我们 Contact](https://ahg.codes)

</div>

---

## 📖 项目简介 | Introduction

**蓝鹰AI网关（BlueEagle AI Gateway）** 是一个全球顶尖大模型统一API网关，提供一站式接入所有主流AI模型的能力。

**BlueEagle AI Gateway** is a unified API gateway for the world's leading large language models, providing one-stop access to all mainstream AI models.

### 🔥 为什么选择蓝鹰？ | Why BlueEagle?

| 指标 Metric | 蓝鹰 BlueEagle | 官方直连 Official | 其他中转 Others |
|:---|:---:|:---:|:---:|
| 💰 消耗倍率 Cost Multiplier | **0.09x** | 1.0x | 0.3x ~ 1.0x |
| 💵 充值比例 Recharge Ratio | **1:1** (¥1=$1) | 1:7+ | 1:5 ~ 1:7 |
| 🔑 API号池 API Pool | **100% 原生官方** | 官方 | 混合/共享 |
| 🔄 故障切换 Failover | **毫秒级自动** | ❌ | 部分支持 |
| ⚡ 负载均衡 Load Balancing | **多账号智能** | ❌ | 部分支持 |
| 🧊 额度有效期 Credit Expiry | **永久有效** | 滚动 | 30~90天 |

> 💡 **这意味着什么？** 使用蓝鹰AI网关，调用GPT-4o每百万Token仅需约 **$0.54**（官方定价$6），节省超过 **91%** 的成本！
>
> 💡 **What does this mean?** With BlueEagle, calling GPT-4o costs only about **$0.54** per million tokens (vs. $6 official), saving over **91%**!

---

## ✨ 核心优势 | Core Advantages

### 🇨🇳 中文

- 💰 **极致性价比** — 0.09x消耗倍率，仅为官方定价的9%，1:1充值比例（充1元=1美元额度）
- 🔑 **100%原生官方号池** — 无掺假、无共享、无二次中转，确保模型输出质量
- 🧪 **免费测试** — 注册即送测试额度，零成本体验所有模型
- 🔄 **智能高可用** — 多账号负载均衡 + 毫秒级自动故障切换，99.9%可用性
- 🔌 **零代码迁移** — 完全兼容OpenAI接口规范，仅需更换 `base_url`
- 🧊 **额度永久有效** — 用多少付多少，余额不清零、不过期

### 🇺🇸 English

- 💰 **Ultimate Cost Efficiency** — 0.09x cost multiplier, only 9% of official pricing, 1:1 recharge ratio (¥1 = $1 credit)
- 🔑 **100% Native Official API Pool** — No mixing, no sharing, no secondary proxying, guaranteed output quality
- 🧪 **Free Trial** — Sign up and get free test credits, zero-cost experience with all models
- 🔄 **Intelligent High Availability** — Multi-account load balancing + millisecond-level auto failover, 99.9% uptime
- 🔌 **Zero-Code Migration** — Fully compatible with OpenAI API spec, just change `base_url`
- 🧊 **Credits Never Expire** — Pay as you go, balance never expires

---

## 📋 支持模型列表 | Supported Models

### 已上线 | Live Now

| 提供商 Provider | 模型 Models |
|:---|:---|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, o1, o1-mini, o1-pro, DALL·E 3, Whisper, TTS |
| **Anthropic** | Claude 4 Opus, Claude 4 Sonnet, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku |
| **Google** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash |
| **Antigravity** | Antigravity系列模型 |

### 即将上线 | Coming Soon

| 提供商 Provider | 模型 Models |
|:---|:---|
| **DeepSeek** | DeepSeek-V3, DeepSeek-R1 |
| **Alibaba** | 通义千问 Qwen 系列 |
| **Meta** | Llama 3, Llama 3.1 |
| **Mistral** | Mistral Large, Mixtral |

> 📌 持续更新中，欢迎访问 [ahg.codes](https://ahg.codes) 查看最新模型列表
>
> 📌 Continuously updating, visit [ahg.codes](https://ahg.codes) for the latest model list

---

## 🚀 快速开始 | Quick Start

### 前置条件 | Prerequisites

1. 前往 [ahg.codes](https://ahg.codes) 注册账号
2. 获取你的 API Key（注册即送免费测试额度）
3. 将 `base_url` 设置为 `https://ahg.codes/v1`

### curl 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    "temperature": 0.7
  }'
```

### Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

### Node.js 示例

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle!' }
    ],
    temperature: 0.7
  });

  console.log(response.choices[0].message.content);
}

main();
```

### 流式输出 | Streaming (Python)

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "写一首关于AI的诗"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

### Claude 模型调用 | Calling Claude Models

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="claude-4-sonnet",
    messages=[
        {"role": "user", "content": "What is the meaning of life?"}
    ]
)

print(response.choices[0].message.content)
```

> 💡 **提示**：所有模型均通过OpenAI兼容接口调用，无需安装额外SDK，仅需更改 `model` 参数即可切换模型。
>
> 💡 **Tip**: All models are called through the OpenAI-compatible API. No additional SDK needed — just change the `model` parameter to switch models.

---

## 💰 充值与计费 | Pricing & Billing

### 计费说明 | How Billing Works

| 项目 Item | 说明 Details |
|:---|:---|
| 💵 充值比例 Recharge Ratio | **1:1** — 充值1元人民币 = 1美元API额度 |
| 💰 消耗倍率 Cost Multiplier | **0.09x** — 仅为官方定价的9% |
| 📊 计费方式 Billing Method | 按量计费 Pay-as-you-go |
| 🧊 额度有效期 Validity | **永久有效 Never Expires** |
| 📈 最低充值 Minimum Top-up | ¥1 起充 |

### 费用对比示例 | Cost Comparison Example

以调用 **GPT-4o** 处理 **1百万Token** 为例：

| 平台 Platform | 费用 Cost | 节省 Savings |
|:---|---:|:---:|
| OpenAI 官方 Official | $6.00 (~¥42) | — |
| **蓝鹰 BlueEagle** | **$0.54 (~¥3.8)** | **节省 91%** |
| 其他中转 Other Proxies | $1.80 ~ $6.00 | 0% ~ 70% |

以调用 **Claude 4 Sonnet** 处理 **1百万Token** 为例：

| 平台 Platform | 费用 Cost | 节省 Savings |
|:---|---:|:---:|
| Anthropic 官方 Official | $3.00 (~¥21) | — |
| **蓝鹰 BlueEagle** | **$0.27 (~¥1.9)** | **节省 91%** |

> 🎯 **实际花费 = 官方定价 × 0.09 × 1（充值比例）**，简单透明，无隐藏费用！
>
> 🎯 **Actual cost = Official Price × 0.09 × 1 (recharge ratio)**, simple and transparent, no hidden fees!

---

## ⚔️ 竞品对比 | Competitive Comparison

| 特性 Feature | 🦅 蓝鹰 BlueEagle | 🔵 OpenRouter | 🟢 OneAPI | 🟡 其他中转 Others |
|:---|:---:|:---:|:---:|:---:|
| **消耗倍率** | **0.09x** ✅ | 0.7x ~ 1.0x | 自定义 | 0.3x ~ 1.5x |
| **充值比例** | **1:1** ✅ | 1:7+ | 自定义 | 1:5 ~ 1:7 |
| **实际成本** | **极低 Ultra-Low** | 中等 Medium | 不定 Varies | 中~高 Med~High |
| **API号池** | **100%原生官方** ✅ | 官方 | 自建 | 混合 Mixed |
| **免费测试** | ✅ 注册即送 | ❌ | — | 部分 Partial |
| **负载均衡** | ✅ 多账号智能 | ❌ | ✅ | 部分 Partial |
| **故障切换** | ✅ 毫秒级 | ❌ | ✅ | ❌ |
| **额度有效期** | **永久** ✅ | 滚动 | 自定义 | 30~90天 |
| **OpenAI兼容** | ✅ 完全兼容 | ✅ | ✅ | 部分 Partial |
| **Claude支持** | ✅ 全系列 | ✅ | ✅ | 部分 Partial |
| **Gemini支持** | ✅ 全系列 | ✅ | 部分 | ❌ |
| **中文支持** | ✅ 原生中文 | ❌ 英文为主 | ✅ | ✅ |

---

## 📁 项目文件结构 | Project Structure

```
BlueEagle-AI-Gateway/
├── README.md                 # 项目说明（本文件）
├── LICENSE                   # MIT 开源协议
├── examples/
│   ├── python_example.py     # Python 调用示例
│   ├── node_example.js       # Node.js 调用示例
│   └── curl_example.sh       # curl 调用示例
└── docs/
    └── MIGRATION_GUIDE.md    # 从官方API迁移指南
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站 Official Site**: [https://ahg.codes](https://ahg.codes)
- 📧 **邮箱 Email**: support@ahg.codes
- 💬 **在线客服 Live Chat**: 通过官网在线客服联系我们
- 📱 **社区 Community**: 欢迎加入我们的用户交流群

> 遇到任何问题？欢迎通过以上方式联系我们，我们承诺24小时内响应！
>
> Any questions? Feel free to reach out — we promise to respond within 24 hours!

---

## ⚠️ 免责声明 | Disclaimer

本项目为 **蓝鹰AI网关** 的宣传介绍仓库，旨在帮助开发者了解和使用我们的API服务。

This repository is a promotional repository for **BlueEagle AI Gateway**, aimed at helping developers understand and use our API services.

- 本仓库中的代码示例仅供演示用途，请替换为您的真实API Key后使用
- Code examples are for demonstration only — please replace with your real API key before use
- 我们保留对服务定价和模型的最终解释权
- We reserve the right of final interpretation for service pricing and models
- 使用本服务时，请遵守当地法律法规及AI模型的使用条款
- Please comply with local laws and AI model terms of service when using this service

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给一个Star！⭐**

**⭐ If this project helps you, please give it a Star! ⭐**

[🌐 立即开始使用 Start Now →](https://ahg.codes)

</div>
