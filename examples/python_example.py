"""
BlueEagle AI Gateway - Python 调用示例
蓝鹰AI网关 Python 示例代码

支持模型：GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro 等
官方网站：https://ahg.codes
"""

from openai import OpenAI

# ============================================
# 配置 | Configuration
# ============================================
API_KEY = "YOUR_API_KEY"  # 替换为你的API Key | Replace with your API key
BASE_URL = "https://ahg.codes/v1"

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)


# ============================================
# 示例1：基础对话 | Basic Chat
# ============================================
def basic_chat():
    """基础对话示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
        ],
        temperature=0.7
    )
    print("Response:", response.choices[0].message.content)
    print("Usage:", response.usage)
    return response


# ============================================
# 示例2：流式输出 | Streaming
# ============================================
def streaming_chat():
    """流式输出示例"""
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "用中文写一首关于人工智能的短诗"}
        ],
        stream=True
    )

    print("\n--- Streaming Output ---")
    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n--- End ---")


# ============================================
# 示例3：调用 Claude 模型 | Claude Model
# ============================================
def claude_chat():
    """Claude 模型调用示例"""
    response = client.chat.completions.create(
        model="claude-4-sonnet",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ],
        temperature=0.7
    )
    print("Claude Response:", response.choices[0].message.content)
    return response


# ============================================
# 示例4：调用 Gemini 模型 | Gemini Model
# ============================================
def gemini_chat():
    """Gemini 模型调用示例"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "What are the latest advances in AI?"}
        ],
        temperature=0.7
    )
    print("Gemini Response:", response.choices[0].message.content)
    return response


# ============================================
# 示例5：多轮对话 | Multi-turn Conversation
# ============================================
def multi_turn_chat():
    """多轮对话示例"""
    messages = [
        {"role": "system", "content": "你是一个专业的编程助手。"},
        {"role": "user", "content": "请用Python实现一个快速排序算法"},
    ]

    # 第一轮
    response1 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        temperature=0.3
    )
    print("Round 1:", response1.choices[0].message.content)

    # 追加助手回复和新的用户消息
    messages.append({"role": "assistant", "content": response1.choices[0].message.content})
    messages.append({"role": "user", "content": "能加上详细注释吗？"})

    # 第二轮
    response2 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        temperature=0.3
    )
    print("Round 2:", response2.choices[0].message.content)


# ============================================
# 示例6：查看可用模型 | List Models
# ============================================
def list_models():
    """查看可用模型列表"""
    models = client.models.list()
    print("Available Models:")
    for model in models.data:
        print(f"  - {model.id}")


# ============================================
# 主函数 | Main
# ============================================
if __name__ == "__main__":
    print("=" * 50)
    print("🦅 BlueEagle AI Gateway - Python Examples")
    print("=" * 50)

    # 运行示例（取消注释以运行）
    # basic_chat()
    # streaming_chat()
    # claude_chat()
    # gemini_chat()
    # multi_turn_chat()
    # list_models()

    print("\n✅ 请取消注释上方函数调用以运行示例")
    print("✅ Uncomment the function calls above to run examples")
    print(f"🌐 官方网站: https://ahg.codes")
