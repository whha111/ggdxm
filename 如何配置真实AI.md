# 如何配置真实的 AI 大模型

## 🎯 重要说明

现在应用已配置为：
1. **优先使用真实的 AI API** 来生成个性化、超级搞笑的嘲讽
2. **如果 API 不可用**，才使用备用的模拟回复

## 🔑 获取 API 密钥

### 方案 1：OpenAI GPT（推荐 - 最强）

1. **访问**: https://platform.openai.com/
2. **注册账号**并充值（需要信用卡）
3. **创建 API Key**: https://platform.openai.com/api-keys
4. **编辑 `.env` 文件**：

```bash
AI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx
API_ENDPOINT=https://api.openai.com/v1/chat/completions
MODEL_NAME=gpt-4-turbo-preview
```

或者用便宜点的：
```bash
MODEL_NAME=gpt-3.5-turbo
```

**费用参考**：
- GPT-3.5: $0.5-1 / 1M tokens（很便宜）
- GPT-4: $10-30 / 1M tokens

### 方案 2：Google Gemini（免费额度）

1. **访问**: https://ai.google.dev/
2. **获取免费 API Key**
3. **编辑 `.env` 文件**：

```bash
AI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXX
API_ENDPOINT=https://generativelanguage.googleapis.com/v1beta/openai/
MODEL_NAME=gemini-pro
```

**优点**：有免费额度，够个人使用

### 方案 3：国内大模型

#### 智谱 AI (ChatGLM)
```bash
AI_API_KEY=your_zhipu_key
API_ENDPOINT=https://open.bigmodel.cn/api/paas/v4/chat/completions
MODEL_NAME=glm-4
```
官网：https://open.bigmodel.cn/

#### 通义千问 (Qwen)
```bash
AI_API_KEY=your_qwen_key
API_ENDPOINT=https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions
MODEL_NAME=qwen-turbo
```
官网：https://dashscope.aliyun.com/

#### 讯飞星火
```bash
AI_API_KEY=your_spark_key
API_ENDPOINT=https://spark-api.xf-yun.com/v1/chat/completions
MODEL_NAME=spark-3.5
```
官网：https://xinghuo.xfyun.cn/

### 方案 4：第三方代理（便宜但不稳定）

如果你有第三方 API 代理的密钥，可以使用：

```bash
AI_API_KEY=你的代理密钥
API_ENDPOINT=代理端点地址
MODEL_NAME=模型名称
```

常见代理端点：
- https://api.gptsapi.net/v1/chat/completions
- https://api.closeai-proxy.xyz/v1/chat/completions
- https://api.openai-hk.com/v1/chat/completions

## ⚙️ 配置步骤

### 1. 编辑 .env 文件

```bash
cd "/Users/qinlinqiu/Desktop/PROOF OF SIN Protocol"
nano .env
```

或者用任何文本编辑器打开 `.env` 文件

### 2. 填入你的配置

```bash
# 你的 API 密钥
AI_API_KEY=sk-your-actual-api-key-here

# API 端点（根据你的服务商）
API_ENDPOINT=https://api.openai.com/v1/chat/completions

# 模型名称
MODEL_NAME=gpt-3.5-turbo
```

### 3. 重启服务器

停止当前服务器（终端按 Ctrl+C），然后重新启动：

```bash
npm start
```

### 4. 测试 API

运行测试脚本：

```bash
node test-api.js
```

如果看到 `✅ API Test Successful!` 说明配置成功！

## 📊 如何验证正在使用 AI

启动服务器后，在浏览器输入忏悔时，查看服务器终端输出：

- 如果看到 `🤖 Calling AI API...` 和 `✅ AI response received` → **正在使用真实 AI**
- 如果看到 `ℹ️ No valid API key, using mock response` → **使用模拟回复**

## 🎨 AI 提示词说明

当前的 AI 提示词已经优化为：

**中文版特点**：
- 根据用户实际情况个性化嘲讽
- 使用大量币圈俚语和梗
- 根据亏损金额调整嘲讽程度
- 超级搞笑，让人笑到停不下来

**英文版特点**：
- Personalized roasting based on actual situation
- Tons of crypto slang and memes
- Scaled roasting by loss amount
- Hilarious and over-the-top

你可以在 `api/roast.js` 的第 193-221 行修改提示词。

## 💰 费用预估

假设平均每次调用：
- 输入: ~300 tokens（提示词）
- 输出: ~200 tokens（回复）
- 总计: ~500 tokens/次

**OpenAI GPT-3.5**:
- 1000次调用 ≈ $0.5（约 3.5元）
- 超级便宜！

**Google Gemini**:
- 免费额度够用（每分钟60次请求）

## 🔧 故障排除

### 问题1：API 一直失败
**解决**：
1. 检查 API_KEY 是否正确
2. 检查 API_ENDPOINT 是否匹配你的服务商
3. 查看服务器日志中的错误信息
4. 运行 `node test-api.js` 测试

### 问题2：回复不够搞笑
**解决**：
1. 修改 `api/roast.js` 中的 systemPrompt
2. 调整 temperature（已设置为1.0最大值）
3. 尝试不同的模型（GPT-4 通常更幽默）

### 问题3：想关闭模拟回复
**解决**：
在 `api/roast.js` 中，将降级逻辑改为返回错误而不是 mock

## 🎉 推荐配置

**最佳性价比**：
- 模型：OpenAI GPT-3.5-turbo
- 成本：几乎可以忽略不计
- 效果：非常好

**最强效果**：
- 模型：OpenAI GPT-4-turbo
- 成本：稍贵但可接受
- 效果：极致搞笑

**完全免费**：
- 模型：Google Gemini
- 成本：0元
- 效果：不错

---

配置好后，享受真正的 AI 驱动的个性化嘲讽吧！🎭

