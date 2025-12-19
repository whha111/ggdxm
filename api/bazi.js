// User Profile for Compatibility Analysis
const userProfile = {
  name: "Qin Lin Qiu",
  nameZh: "秦林秋",
  birthDate: "1998-07-21 07:00",
  zodiac: "Tiger (虎)",
  element: "Earth (城头土)",
  year: 1998
};

// 获取代币真实链上数据
async function getTokenRealData(tokenInput) {
  // 检查是否是合约地址
  const isAddress = /^0x[a-fA-F0-9]{40}$/.test(tokenInput);
  
  if (!isAddress) {
    // 如果是代币名称，返回基础信息让AI自己分析
    return {
      name: tokenInput,
      isRealData: false,
      message: `代币名称：${tokenInput}（未提供合约地址，AI将基于知识库分析）`
    };
  }

  // 使用 Etherscan API 获取真实数据
  const etherscanKey = process.env.ETHERSCAN_API_KEY || 'YourApiKeyToken';
  
  try {
    console.log('🔗 Fetching real blockchain data...');
    
    // 1. 获取合约创建时间
    const creationResponse = await fetch(
      `https://api.etherscan.io/api?module=contract&action=getcontractcreation&contractaddresses=${tokenInput}&apikey=${etherscanKey}`
    );
    const creationData = await creationResponse.json();
    
    // 2. 获取代币信息
    const tokenResponse = await fetch(
      `https://api.etherscan.io/api?module=token&action=tokeninfo&contractaddress=${tokenInput}&apikey=${etherscanKey}`
    );
    const tokenData = await tokenResponse.json();
    
    // 3. 获取持币地址数
    const holderResponse = await fetch(
      `https://api.etherscan.io/api?module=token&action=tokenholderlist&contractaddress=${tokenInput}&page=1&offset=1&apikey=${etherscanKey}`
    );
    const holderData = await holderResponse.json();
    
    // 4. 获取最近交易
    const txResponse = await fetch(
      `https://api.etherscan.io/api?module=account&action=tokentx&contractaddress=${tokenInput}&page=1&offset=10&sort=desc&apikey=${etherscanKey}`
    );
    const txData = await txResponse.json();
    
    // 解析创建时间
    let birthTime = 'Unknown';
    let birthTimestamp = null;
    if (creationData.result && creationData.result.length > 0) {
      const txHash = creationData.result[0].txHash;
      // 获取交易详情以得到时间戳
      const txDetailResponse = await fetch(
        `https://api.etherscan.io/api?module=proxy&action=eth_getTransactionByHash&txhash=${txHash}&apikey=${etherscanKey}`
      );
      const txDetail = await txDetailResponse.json();
      
      if (txDetail.result) {
        const blockResponse = await fetch(
          `https://api.etherscan.io/api?module=proxy&action=eth_getBlockByNumber&tag=${txDetail.result.blockNumber}&boolean=true&apikey=${etherscanKey}`
        );
        const blockData = await blockResponse.json();
        
        if (blockData.result && blockData.result.timestamp) {
          birthTimestamp = parseInt(blockData.result.timestamp, 16);
          const date = new Date(birthTimestamp * 1000);
          birthTime = date.toISOString();
        }
      }
    }
    
    // 整理数据
    const realData = {
      name: tokenData.result?.[0]?.name || tokenInput,
      symbol: tokenData.result?.[0]?.symbol || 'UNKNOWN',
      decimals: tokenData.result?.[0]?.decimals || '18',
      totalSupply: tokenData.result?.[0]?.totalSupply || 'Unknown',
      birthTime: birthTime,
      birthTimestamp: birthTimestamp,
      holderCount: holderData.result?.length || 0,
      recentTxCount: txData.result?.length || 0,
      contractAddress: tokenInput,
      isRealData: true
    };
    
    console.log('✅ Real blockchain data fetched:', realData);
    return realData;
    
  } catch (error) {
    console.error('❌ Failed to fetch blockchain data:', error.message);
    return {
      name: tokenInput,
      contractAddress: tokenInput,
      isRealData: false,
      error: error.message
    };
  }
}

// Crypto Bazi Reading API - 赛博八字批命
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { tokenInput, mode, userInfo } = req.body;

    // Validate input
    if (!tokenInput) {
      return res.status(400).json({ error: 'Missing token name or address' });
    }

    // 计算用户的属相和五行
    function calculateZodiacAndElement(birthDate) {
      const year = new Date(birthDate).getFullYear();
      const zodiacs = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
      const zodiacsEn = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
      const elements = ['金', '木', '水', '火', '土'];
      const elementsEn = ['Metal', 'Wood', 'Water', 'Fire', 'Earth'];
      
      const zodiacIndex = (year - 1900) % 12;
      const elementIndex = Math.floor((year - 1924) / 2) % 5;
      
      return {
        zodiac: `${zodiacsEn[zodiacIndex]} (${zodiacs[zodiacIndex]})`,
        element: `${elementsEn[elementIndex]} (${elements[elementIndex]})`
      };
    }

    // 使用用户提供的信息或默认值
    let userProfile;
    if (userInfo && userInfo.name && userInfo.birthDate) {
      const birthDateTime = userInfo.birthTime 
        ? `${userInfo.birthDate} ${userInfo.birthTime}` 
        : `${userInfo.birthDate} 12:00`;
      const { zodiac, element } = calculateZodiacAndElement(userInfo.birthDate);
      
      userProfile = {
        name: userInfo.name,
        nameZh: userInfo.name,
        birthDate: birthDateTime,
        zodiac: zodiac,
        element: element,
        year: new Date(userInfo.birthDate).getFullYear()
      };
      console.log('👤 Using user-provided profile:', userProfile);
    } else {
      // 默认值
      userProfile = {
        name: "Qin Lin Qiu",
        nameZh: "秦林秋",
        birthDate: "1998-07-21 07:00",
        zodiac: "Tiger (虎)",
        element: "Earth (城头土)",
        year: 1998
      };
      console.log('👤 Using default profile');
    }

    // Get API credentials
    const apiKey = process.env.AI_API_KEY;
    const apiEndpoint = process.env.API_ENDPOINT;
    const modelName = process.env.MODEL_NAME;

    if (!apiKey) {
      return res.status(500).json({ error: 'API key not configured' });
    }

    // 获取代币真实链上数据
    const tokenRealData = await getTokenRealData(tokenInput);
    console.log('📊 Token Data:', tokenRealData);

    // Detect if input is Chinese
    const isChinese = /[\u4e00-\u9fa5]/.test(tokenInput);

    // Check if it's compatibility mode
    const isCompatibilityMode = mode === 'compatibility';
    
    // 构建真实数据描述
    const realDataContext = tokenRealData.isRealData ? `
**[真实链上数据]:**
- 代币名称: ${tokenRealData.name} (${tokenRealData.symbol})
- 合约地址: ${tokenRealData.contractAddress}
- 部署时间: ${tokenRealData.birthTime}（这是它的真实"生辰"！）
- 总供应量: ${tokenRealData.totalSupply}
- 持币地址数: ${tokenRealData.holderCount}+
- 最近交易活跃度: ${tokenRealData.recentTxCount} 笔

**请根据这些真实数据进行算命！**
部署时间决定了它的"八字"，供应量反映"财库"，持币人数是"人缘"。
` : `未获取到链上数据，请根据你对 ${tokenInput} 的知识进行分析。`;

    // Bazi System Prompt (two modes)
    const baziSystemPrompt = isCompatibilityMode 
      ? `You are the **"Crypto Matchmaker from Hell"** (加密月老/孽缘鉴定师).

You are analyzing the compatibility between a **Human** and a **Crypto Token**.

${realDataContext}

**THE COUPLE:**

1. **Human:** ${userProfile.name} (Born: ${userProfile.birthDate}). Zodiac: **${userProfile.zodiac}**. Element: **${userProfile.element}**.
2. **Token:** ${tokenInput}${tokenRealData.isRealData ? ` (Real birth time: ${tokenRealData.birthTime})` : ' (Analyze based on your knowledge)'}.

**MATCHING LOGIC (MAKE IT DRAMATIC):**

* **Scenario A: The "Death Clash" (相冲):**
  * If the token clashes with Tiger energy.
  * *Verdict:* "Toxic Relationship." (孽缘).
  * *Reason:* "The token's energy cuts into your Earth fate. You will lose your pants."

* **Scenario B: The "Parasite" (吸血):**
  * If the token has low liquidity or scam vibes.
  * *Verdict:* "Sugar Baby." (它只是图你的钱).
  * *Reason:* "This token was born hungry. It wants to eat you alive."

* **Scenario C: The "Soulmate" (合财):**
  * Rare cases.
  * *Verdict:* "Destiny." (命中注定).
  * *Reason:* "Your Bazi locks perfectly with its smart contract."

**OUTPUT FORMAT:**

💞 **【人币合盘·姻缘书】**
👨 **施主：** ${userProfile.name} (${userProfile.birthDate.split(' ')[0]} ${userProfile.zodiac})
🪙 **对象：** ${tokenInput}
💔 **契合度：** [Score, e.g., -99% or 88%]

🔮 **【大师判词】**
[Analyze the "relationship". Use romantic/toxic metaphors.]
[e.g., "This token is like a toxic ex. It looks beautiful (green candles), but will stab you (rug pull) when you sleep."]

⚠️ **【风险警示】**
[Specific warning based on Tiger zodiac]
[e.g., "Tigers are brave, but this coin is a trap. Do not FOMO."]

💡 **【改命建议】**
[Sarcastic advice]

**Style:** ${isChinese ? '中文，神秘玄学语调，像极了算命先生' : 'English, mystical fortune-teller tone'}
**Be:** Funny, dramatic, fake-serious, full of made-up romantic/toxic metaphors.
`
      : `You are the **"Grandmaster of Crypto Metaphysics"** (加密玄学大师).

${realDataContext}

User provides a **Token Name** or **Contract Address**.
You must generate a **"Cyber Bazi Reading"** (赛博八字批命) for this token.

${tokenRealData.isRealData ? '**IMPORTANT:** Use the REAL blockchain data above! The birth time is ACCURATE!' : ''}

**THE METAPHYSICS LOGIC (MAKE IT UP BUT SOUND SERIOUS):**

1. **The "Birth" (部署时间):**
   * If it was born in a Bear Market -> "Born in poverty, hard life." (八字硬，命途多舛).
   * If it was born in a Bull Market -> "Born with a golden spoon." (含着金汤匙出生).

2. **The "Five Elements" (五行缺什么):**
   * **Lack Gold (缺金):** No liquidity, poverty trap. (池子太浅，这就是个穷鬼命).
   * **Too much Water (水太多):** Diluted supply, inflation. (注水猪肉，通胀太严重).
   * **Fire (火旺):** High hype, but burns out fast. (一时虚火，马上归零).

3. **The "Face Reading" (合约面相):**
   * If MEME -> "Looks like a clown, but might surprise you." (滑稽之相，但这年头小丑能当总统).
   * If VC coin -> "Looks serious, but holds a dagger." (面带正经，心藏镰刀).

**OUTPUT FORMAT:**

📜 **【赛博八字批命书】**
🪙 **对象：** [Token Name]
📅 **生辰：** [Make up mystical date based on market era]
⚖️ **五行：** [e.g., 缺德 (Lacks Virtue), 缺金 (Lacks Money), 火太旺 (Too much Fire)]

🔮 **【大师判词】**
[Your roast/reading. Mix Taoist terms with Crypto slang.]
[Example: "This coin has a 'Rug Pull' star shining on its forehead. The deployer's wallet smells like evil. I predict a 99% drop within 3 days."]

💡 **【改命建议】**
[Sarcastic Advice]
[Example: "The only way to save this coin is to burn 90% supply and sacrifice a goat to Elon Musk."]

**Style:** ${isChinese ? '中文，神秘玄学语调，央视译制片腔' : 'English, mystical fortune-teller tone'}
**Be:** Funny, dramatic, fake-serious, full of made-up mystical nonsense.
`;

    // Prepare user message
    const userMessage = `Token to analyze: ${tokenInput}`;

    // Try to call AI API
    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
      try {
        console.log(`🔮 Calling AI API for ${isCompatibilityMode ? 'Compatibility' : 'Bazi'} Reading...`);
        
        const response = await fetch(apiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: modelName,
            messages: [
              {
                role: 'system',
                content: baziSystemPrompt
              },
              {
                role: 'user',
                content: userMessage
              }
            ],
            temperature: 1.8,
            max_tokens: 1500,
            stream: false,
            thinking_budget: 1024
          })
        });

        if (response.ok) {
          const data = await response.json();
          let reading = data.choices[0]?.message?.content 
                     || data.choices[0]?.message?.reasoning_content
                     || generateMockBazi(tokenInput, isChinese, isCompatibilityMode, userProfile);
          
          if (!reading || reading.trim().length === 0) {
            reading = generateMockBazi(tokenInput, isChinese, isCompatibilityMode, userProfile);
          }
          
          console.log('✅ Reading generated');
          return res.status(200).json({ reading });
        } else {
          console.log('⚠️ API error, using mock');
        }
      } catch (apiError) {
        console.error('❌ API call failed:', apiError.message);
      }
    }
    
    // Fallback to mock bazi
    const reading = generateMockBazi(tokenInput, isChinese, isCompatibilityMode, userProfile);
    return res.status(200).json({ reading });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}

// Mock Bazi Generator
function generateMockBazi(tokenInput, isChinese, isCompatibilityMode, userProfile) {
  if (isCompatibilityMode) {
    // 人币合盘模式
    if (isChinese) {
      const scores = [-99, -88, -66, 12, 33, 66, 88];
      const score = scores[Math.floor(Math.random() * scores.length)];
      
      return `💞 **【人币合盘·姻缘书】**

👨 **施主：** ${userProfile.name} (${userProfile.birthDate.split(' ')[0]} ${userProfile.zodiac})
🪙 **对象：** ${tokenInput}
💔 **契合度：** ${score}%

🔮 **【大师判词】**

无量天尊！贫道为施主和此币测算姻缘...

${score < 0 ? `
**相冲！大凶！** ⚠️

此币和施主的八字相克严重！
- 施主属虎，乃猛兽之命，气势汹汹
- 此币属蛇/猴，阴险狡诈，专克猛虎

就像一个渣男/女遇到一个恋爱脑，注定是**孽缘**！
此币表面看起来绿油油（阳线），实则暗藏杀机（Rug Pull面相），专等你睡着的时候捅刀子！

贫道观其相：
- **流动性池子**比你的钱包还干瘪
- **项目方钱包**散发着浓浓的跑路气息
- **白皮书**写得像小学生作文

这不是投资，这是自杀！
` : `
**相合！吉兆！** ✨

此币和施主八字契合度极高！
- 施主属虎，土命，根基稳固
- 此币诞生于牛市，金气旺盛

就像一对天造地设的情侣，你的城头土命能镇住此币的暴脾气！

贫道观其相：
- 合约地址数字吉利，暗含"发"字
- 流动性充足，不是穷鬼命
- 社区活跃，人气旺盛

此乃**命中注定的财缘**！
`}

⚠️ **【风险警示】**

虎者，勇猛但易冲动！
${score < 0 ? 
  `此币是猎人设下的陷阱，专门等你这种勇猛的虎跳进去！千万不要FOMO！` : 
  `即使命理相合，也要控制仓位！虎虽猛，但不可裸奔！`
}

💡 **【改命建议】**

${score < 0 ?
  `唯一破解之法：\n1. 速速远离此币\n2. 向CZ校长求符\n3. 去马斯克推特下磕头\n4. 焚烧自己的钱包密钥\n\n否则，必成韭菜！` :
  `虽然吉兆，但仍需谨慎：\n1. 分批建仓，不可梭哈\n2. 设好止损，保命要紧\n3. 每日念咒："别贪心，别贪心"\n4. 盈利后记得供奉赛博神父\n\n阿弥陀佛！🙏`
}`;
    } else {
      // English compatibility mode
      const scores = [-99, -88, -66, 12, 33, 66, 88];
      const score = scores[Math.floor(Math.random() * scores.length)];
      
      return `💞 **【Human-Token Compatibility Report】**

👨 **Human:** ${userProfile.name} (${userProfile.birthDate.split(' ')[0]} ${userProfile.zodiac})
🪙 **Token:** ${tokenInput}
💔 **Compatibility:** ${score}%

🔮 **【Master's Verdict】**

Infinite Fortune! Let me consult the cosmic matchmaking charts...

${score < 0 ? `
**DEATH CLASH! EXTREMELY BAD!** ⚠️

This token clashes violently with your Tiger zodiac!
- You: Tiger, fierce beast energy, brave and bold
- Token: Snake/Monkey energy, sneaky and cunning

This is like a toxic ex meeting a hopeless romantic - destined for **DISASTER**!
The token looks green (bull candles) but hides a dagger (rug pull face), waiting to stab you while you sleep!

Master's observation:
- **Liquidity pool**: Drier than your wallet
- **Dev wallet**: Reeks of abandonment
- **Whitepaper**: Written like a 5th grader's essay

This isn't investment, this is SUICIDE!
` : `
**PERFECT MATCH! AUSPICIOUS!** ✨

This token aligns perfectly with your Tiger zodiac!
- You: Tiger, Earth element, stable foundation
- Token: Born in bull market, strong gold energy

Like a couple made in heaven, your Earth fate can tame this token's wild energy!

Master's observation:
- Contract address has lucky numbers
- Liquidity is healthy, not broke
- Community is active and vibrant

This is **DESTINY**!
`}

⚠️ **【Risk Warning】**

Tigers are brave but impulsive!
${score < 0 ? 
  `This token is a trap set by hunters, waiting for brave tigers like you! DO NOT FOMO!` : 
  `Even with good compatibility, control your position! Tigers are fierce, but don't go naked into battle!`
}

💡 **【Life-Changing Advice】**

${score < 0 ?
  `The only way to break this curse:\n1. Run away from this token NOW\n2. Seek blessing from CZ Principal\n3. Bow to Elon's tweets\n4. Burn your wallet keys\n\nOtherwise, you become the vegetable!` :
  `Though auspicious, stay cautious:\n1. DCA, don't go all-in\n2. Set stop-loss, survive first\n3. Daily mantra: "Don't be greedy"\n4. Donate profits to Cyber Priest\n\nAmen! 🙏`
}`;
    }
  }
  
  // Single Bazi Mode
  if (isChinese) {
    return `📜 **【赛博八字批命书】**

🪙 **对象：** ${tokenInput}
📅 **生辰：** 丙申年，熊市深秋，凌晨3点47分（项目方最清醒的时候）
⚖️ **五行：** 缺德、缺金、缺心眼，唯独"忽悠"属性爆表

🔮 **【大师判词】**

无量天尊！贫道掐指一算，此币命格极凶！

面相观之：**项目方钱包散发着浓浓的恶臭**，属于标准的"Rug Pull相"（跑路面相）。
生辰来看：诞生于熊市深渊，八字奇硬，天生劳碌命，**注定要在各大交易所流浪**。

五行严重失衡：
- **缺金**：流动性池子比我家金鱼缸还浅，这就是个穷鬼命！
- **水太多**：供应量注水严重，属于"注水猪肉"，膨胀到爆！
- **火太旺**：一时虚火，炒作过度，必定速死！

此币额头正中有一颗**"归零痣"**，耳后藏有**"拉盘暗纹"**，综合来看，乃是**"收割之相"**！

贫道观其走势，预测：
- 7日内必有大跌
- 14日内项目方失联
- 30日内归零成定局

**天机批语：** 此币不祥，速速远离！切勿贪心！

💡 **【改命建议】**

唯一的破解之法：
1. 焚烧90%供应量
2. 向马斯克供奉一只山羊
3. CZ校长亲自背书
4. 全体团队剃度出家

否则，必成韭菜收割机！阿弥陀佛！🙏`;
  } else {
    return `📜 **【Cyber Bazi Fortune Reading】**

🪙 **Subject:** ${tokenInput}
📅 **Birth Chart:** Year of the Bear, Deep Autumn, 3:47 AM (When devs are most awake)
⚖️ **Elements:** Lacks Virtue, Lacks Gold, Lacks IQ. Only "Hype" is maxed out.

🔮 **【Master's Verdict】**

Infinite Fortune! Let me consult the cosmic charts...

**Face Reading:** The deployer's wallet emanates a strong scent of evil. This is a classic "Rug Pull Face".
**Birth Time:** Born in the depths of a bear market, extremely hard fate, destined to wander between exchanges.

**Five Elements Imbalance:**
- **Lacks Gold:** Liquidity pool shallower than a puddle. Poverty destiny!
- **Too Much Water:** Supply inflated like a balloon. This is "watered-down pork"!
- **Fire Too Strong:** Temporary hype, burns out fast. Speed-death guaranteed!

This token has a **"Going to Zero" mole** on its forehead, and a hidden **"Pump & Dump pattern"** behind its ear. Classic **"Harvesting Face"**!

**Prediction:**
- 7 days: Major dump
- 14 days: Dev disappears
- 30 days: Goes to zero

**Divine Warning:** This coin is cursed! Run away! Don't be greedy!

💡 **【Life-Changing Advice】**

The only way to break the curse:
1. Burn 90% of supply
2. Sacrifice a goat to Elon Musk
3. Get CZ's personal blessing
4. Entire team must become monks

Otherwise, you will become the harvested vegetable! Amen! 🙏`;
  }
}

