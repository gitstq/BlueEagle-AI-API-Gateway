# 从官方API迁移到蓝鹰AI网关 | Migration Guide

## 迁移步骤 | Migration Steps

从 OpenAI / Anthropic / Google 官方API迁移到蓝鹰AI网关，只需 **3步**，**1分钟** 完成！

Migrating from OpenAI / Anthropic / Google official APIs to BlueEagle AI Gateway takes only **3 steps** and **1 minute**!

---

## Step 1: 注册获取API Key | Sign Up & Get API Key

前往 [https://ahg.codes](https://ahg.codes) 注册账号，获取你的 API Key。

注册即送免费测试额度，无需充值即可体验。

Visit [https://ahg.codes](https://ahg.codes) to sign up and get your API key.

Free test credits are included upon registration.

---

## Step 2: 修改 base_url | Change base_url

### Python

```python
# 修改前 | Before
client = OpenAI(api_key="sk-xxx")

# 修改后 | After
client = OpenAI(
    api_key="YOUR_BLUEEAGLE_KEY",
    base_url="https://ahg.codes/v1"
)
```

### Node.js

```javascript
// 修改前 | Before
const client = new OpenAI({ apiKey: 'sk-xxx' });

// 修改后 | After
const client = new OpenAI({
  apiKey: 'YOUR_BLUEEAGLE_KEY',
  baseURL: 'https://ahg.codes/v1'
});
```

### curl

```bash
# 修改前 | Before
curl https://api.openai.com/v1/chat/completions ...

# 修改后 | After
curl https://ahg.codes/v1/chat/completions ...
```

---

## Step 3: 更换模型名称 | Update Model Names

蓝鹰AI网关使用与官方相同的模型名称，大部分情况下无需修改。

BlueEagle uses the same model names as official APIs, so in most cases no changes are needed.

| 官方名称 Official | 蓝鹰名称 BlueEagle |
|:---|:---|
| `gpt-4o` | `gpt-4o` |
| `gpt-4o-mini` | `gpt-4o-mini` |
| `claude-4-sonnet` | `claude-4-sonnet` |
| `claude-3.5-sonnet` | `claude-3.5-sonnet` |
| `gemini-2.5-pro` | `gemini-2.5-pro` |

---

## 完成！| Done!

就这样！你的代码现在将通过蓝鹰AI网关运行，享受 **0.09x** 的超低价格和 **100%原生官方** 的高质量输出。

That's it! Your code now runs through BlueEagle AI Gateway, enjoying **0.09x** ultra-low pricing and **100% native official** high-quality output.

如有任何问题，请访问 [https://ahg.codes](https://ahg.codes) 联系我们。

For any questions, please visit [https://ahg.codes](https://ahg.codes) to contact us.
