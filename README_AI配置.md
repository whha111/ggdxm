# ✅ AI 驱动的嘲讽系统已配置完成！

## 🎯 当前状态

### ✅ 已完成
1. **AI 提示词优化** - 让 AI 根据用户实际输入生成个性化、超级搞笑的嘲讽
2. **智能降级系统** - 优先使用真实 AI，失败时自动使用备用回复
3. **详细日志** - 可以看到是在用 AI 还是备用回复

### 📊 工作原理

```
用户提交忏悔
    ↓
检查是否有有效的 API 密钥
    ↓
有 → 调用真实 AI API (GPT/Gemini/etc.)
    ↓
    成功 → 返回 AI 生成的个性化嘲讽 ✨
    ↓
    失败 → 降级使用智能模拟回复 🤖
    ↓
无 → 直接使用智能模拟回复 🤖
```

## 🤖 AI 提示词特点

当你配置好真实的 AI 后，它会：

### 中文版
- 🎭 **个性化分析**：仔细读你的具体情况
- 💰 **金额敏感**：亏得越多嘲得越狠
- 🎪 **关键词识别**：看到合约、NFT、土狗等词会针对性开玩笑
- 😂 **超级搞笑**：使用大量网络梗和表情符号
- 🎯 **币圈俚语**：韭菜、被套、跑路、梭哈、FOMO 等

### 英文版  
- 🎭 **Personalized**: Analyzes your specific situation
- 💰 **Amount-scaled**: Bigger loss = harder roast
- 🎪 **Keyword-aware**: Targets NFTs, leverage, shitcoins, etc.
- 😂 **Hilarious**: Over-the-top and meme-filled
- 🎯 **Crypto slang**: REKT, NGMI, rug pull, diamond hands, etc.

## 🔑 如何启用真实 AI

### 快速开始（推荐 OpenAI）

1. **获取 API Key**: https://platform.openai.com/api-keys
2. **编辑 `.env` 文件**：

```bash
AI_API_KEY=sk-proj-your-actual-openai-key
API_ENDPOINT=https://api.openai.com/v1/chat/completions
MODEL_NAME=gpt-3.5-turbo
```

3. **重启服务器**：
```bash
# 终端按 Ctrl+C 停止
npm start
```

4. **测试**：在浏览器打开 http://localhost:3000 试试！

### 查看详细配置

完整的配置指南请看：`如何配置真实AI.md`

包含：
- ✅ OpenAI GPT（最推荐）
- ✅ Google Gemini（有免费额度）
- ✅ 国内大模型（智谱、通义、星火等）
- ✅ 第三方代理

## 📊 如何确认正在使用 AI

启动服务器后，查看终端日志：

### 使用真实 AI 时：
```
🤖 Calling AI API... { endpoint: '...', model: '...' }
✅ AI response received successfully
```

### 使用备用回复时：
```
ℹ️ No valid API key, using mock response
```
或
```
❌ API error: ...
⚠️ Falling back to mock response
```

## 💰 费用参考

**OpenAI GPT-3.5（最推荐）**：
- 每次调用 ~500 tokens
- 1000次调用 ≈ $0.5（约3.5元人民币）
- **几乎免费！**

**Google Gemini**：
- 免费额度：每分钟 60 次请求
- **完全够个人使用！**

## 🎨 提示词在哪里

在 `api/roast.js` 文件的第 **193-221** 行

你可以随时修改提示词来调整 AI 的风格！

## 🧪 测试效果

### 当前使用备用回复
由于没有有效的 API 密钥，现在使用的是智能模拟回复：
- ✅ 根据金额分级嘲讽
- ✅ 识别15+种关键词场景
- ✅ 随机变化的搞笑结尾
- ✅ 支持中英文

### 配置真实 AI 后
AI 会根据你的**实际输入**创作独一无二的嘲讽：
- 🎭 每次回复都不一样
- 🎪 更加个性化和针对性
- 😂 更加搞笑和有创意
- 🔥 真正的"毒舌赛博神父"

## 🚀 推荐配置

**性价比之王**：
```bash
MODEL_NAME=gpt-3.5-turbo
```
- 快速、便宜、效果好

**极致效果**：
```bash
MODEL_NAME=gpt-4-turbo-preview
```
- 更幽默、更有创意、更个性化

**完全免费**：
```bash
# 使用 Google Gemini
AI_API_KEY=your_gemini_key
API_ENDPOINT=https://generativelanguage.googleapis.com/v1beta/openai/
MODEL_NAME=gemini-pro
```

## 📝 示例对比

### 备用回复（当前）
```
输入：买了个土狗币想翻100倍
输出：土狗？MEME币？你以为买了SHIB第二就能暴富？
      醒醒，人家已经跑路去马尔代夫了！
```
✅ 好笑，但相对固定

### 真实 AI（配置后）
```
输入：买了个土狗币想翻100倍
输出：[AI 会根据具体情况创作]
      可能会问你币的名字、分析你的心理、
      编一个搞笑故事、给你起外号等等
```
✨ 每次都不一样，更有趣！

## 🎉 总结

- ✅ **现在就能用**：备用回复已经很好笑了
- 🚀 **配置 AI 更强**：个性化、创意无限
- 💰 **成本极低**：几块钱能用很久
- 🎭 **随时切换**：有 key 用 AI，没 key 用备用

---

**马上试试**：http://localhost:3000

想要最佳体验？去 https://platform.openai.com/ 注册个 API key 吧！

