# 🆓 获取免费的 Google Gemini API 密钥

## 🎯 为什么需要新密钥

你当前的密钥格式：`sk-M0eI7Bp...`
- ❌ 这是第三方代理服务的格式
- ❌ 可能已经失效或需要特定端点
- ✅ **建议获取 Google 官方免费密钥**

Google 官方密钥格式：`AIzaSy...`（以 AIzaSy 开头）

## 📝 获取步骤（5分钟搞定）

### 步骤 1：访问 Google AI Studio

🔗 **打开浏览器访问**：https://aistudio.google.com/

### 步骤 2：登录 Google 账号

- 使用你的 Gmail 账号登录
- 如果没有，注册一个（免费）

### 步骤 3：获取 API Key

1. 在页面左侧找到 **"Get API key"** 或 **"获取API密钥"**
2. 点击 **"Create API key"** 或 **"创建API密钥"**
3. 选择项目（如果是第一次，会自动创建）
4. 复制生成的密钥（格式：`AIzaSy...`）

### 步骤 4：配置到项目

编辑 `.env` 文件：

```bash
AI_API_KEY=AIzaSy你刚才复制的密钥
API_ENDPOINT=https://generativelanguage.googleapis.com/v1beta/openai/chat/completions
MODEL_NAME=gemini-pro
```

或者使用最新的 Gemini 1.5：

```bash
MODEL_NAME=gemini-1.5-flash
```

### 步骤 5：重启服务器

```bash
# 终端按 Ctrl+C 停止服务器
npm start
```

## 💰 Google Gemini 免费额度

✅ **完全免费**的额度：
- 每分钟：60 次请求
- 每天：1500 次请求
- 每月：足够个人使用

✅ **无需信用卡**

## 🧪 测试新密钥

获取密钥后，运行测试：

```bash
cd "/Users/qinlinqiu/Desktop/PROOF OF SIN Protocol"
node test-api.js
```

应该看到：`✅ API Test Successful!`

## 🆚 对比

### 当前密钥（第三方代理）
- ❌ 端点不明确
- ❌ 可能随时失效
- ❌ 可能收费
- ❌ 目前无法使用

### Google 官方密钥
- ✅ 官方稳定
- ✅ 完全免费
- ✅ 额度充足
- ✅ 5分钟搞定

## 📱 手机也能获取

如果电脑访问不了 Google：
1. 手机开代理
2. 访问 https://aistudio.google.com/
3. 获取密钥后发到电脑

## ❓ 常见问题

**Q: 我没有代理，无法访问 Google 怎么办？**
A: 可以使用国内的大模型服务：

**智谱 AI（ChatGLM）**
```bash
# 注册：https://open.bigmodel.cn/
AI_API_KEY=你的智谱密钥
API_ENDPOINT=https://open.bigmodel.cn/api/paas/v4/chat/completions
MODEL_NAME=glm-4
```

**通义千问**
```bash
# 注册：https://dashscope.aliyun.com/
AI_API_KEY=你的通义密钥
API_ENDPOINT=https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions
MODEL_NAME=qwen-turbo
```

这些都有免费额度！

## 🎉 完成后的效果

配置成功后，你的应用会：
- ✅ 使用真实的 Gemini AI
- ✅ 每次回复都独一无二
- ✅ 根据用户实际输入个性化嘲讽
- ✅ 超级搞笑，创意无限

---

**现在就去获取吧**！https://aistudio.google.com/

