# API 配置说明

## 当前状态

✅ **应用已启动并正常工作！**

项目现在使用**智能降级模式**：
- 如果有效的 API 密钥，会尝试调用真实的 AI API
- 如果 API 调用失败或没有有效密钥，会自动使用模拟响应（Mock Response）

这样可以确保应用始终可以正常运行和演示。

## 如何使用真实的 AI API

### 方案 1: 使用 OpenAI API（推荐）

1. 访问 https://platform.openai.com/
2. 注册并获取 API 密钥
3. 编辑 `.env` 文件：

```bash
AI_API_KEY=sk-your_openai_api_key_here
API_ENDPOINT=https://api.openai.com/v1/chat/completions
MODEL_NAME=gpt-4-turbo-preview
```

4. 重启服务器

### 方案 2: 使用 Google Gemini API

1. 访问 https://ai.google.dev/
2. 获取 Gemini API 密钥
3. 编辑 `.env` 文件：

```bash
AI_API_KEY=your_gemini_api_key_here
API_ENDPOINT=https://generativelanguage.googleapis.com/v1beta/openai/
MODEL_NAME=gemini-pro
```

4. 重启服务器

### 方案 3: 使用第三方代理服务

如果你有第三方 API 代理服务的密钥，编辑 `.env` 文件并填入相应的端点和密钥。

常见的代理端点：
- https://api.gptsapi.net/v1/chat/completions
- https://api.closeai-proxy.xyz/v1/chat/completions
- https://api.openai-hk.com/v1/chat/completions

## 当前模拟响应说明

应用现在内置了智能模拟响应功能：

### 中文响应示例
- 检测中文输入自动使用中文回复
- 使用 Web3 和加密货币相关的中文俚语
- 风格：讽刺、幽默、带有赛博朋克感

### 英文响应示例
- 自动检测英文输入
- 使用 crypto 相关的英文俚语（REKT, FOMO, Diamond Hands 等）
- 同样风格：讽刺、有趣、充满 meme 文化

## 测试 API

运行以下命令测试当前 API 配置：

```bash
cd "/Users/qinlinqiu/Desktop/PROOF OF SIN Protocol"
node test-api.js
```

## 重启服务器

修改 `.env` 文件后，需要重启服务器：

```bash
# 停止服务器（在运行服务器的终端按 Ctrl+C）
# 然后重新启动
npm start
```

## 故障排除

### 问题：API 调用失败
**解决方案**：应用会自动降级到模拟响应，不影响使用

### 问题：想要禁用模拟响应
**解决方案**：在 `api/roast.js` 中修改降级逻辑，当 API 失败时返回错误而不是模拟响应

### 问题：模拟响应不够好玩
**解决方案**：编辑 `api/roast.js` 中的 `generateMockRoast` 函数，添加更多创意响应

---

**享受你的 PROOF OF SIN PROTOCOL 吧！** ⚠️💀🔥

