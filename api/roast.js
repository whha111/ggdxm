// 智能嘲讽生成器 - 地狱级毒舌版
function generateMockRoast(lossAmount, confession, isChinese) {
  const amount = lossAmount.replace(/[^\d]/g, '');
  const numAmount = parseInt(amount) || 0;
  const confessionLower = confession.toLowerCase();
  
  // 地狱级毒舌库
  if (isChinese) {
    const titles = [
      "【系统】：检测到生物多样性奇迹 🧬",
      "【系统】：智商盆地挖掘现场 ⛏️",
      "【系统】：人类迷惑行为大赏 🎪",
      "【系统】：慈善家排行榜更新中 💸",
      "【系统】：正在为您的智商默哀 🕯️"
    ];
    
    const openings = [
      `哈？？？${lossAmount}？你是嫌钱烫手还是嫌命太长？🔥`,
      `噗...对不起我没忍住。${lossAmount}就这么没了？你是在给区块链做慈善吗？🙏`,
      `我都惊了！哪怕是把${lossAmount}扔进绞肉机，它还得卡两下呢！😱`,
      `兄弟，你这波操作让牛顿的棺材板都飞出太阳系了！🌌`,
      `如果愚蠢能发电，你现在的操作足够供整个上海用电一整年！⚡`
    ];

    const roasts = [
      `你以为你在投资？不不不，你是在**行为艺术**！你是在用真金白银向世界证明："看啊！我有一个多么纯洁而光滑的大脑！" 🧠✨`,
      `我敢打赌，交易所的老板看到你的单子时，肯定把刚喝进嘴里的82年拉菲都喷出来了，然后指着屏幕对秘书说："快看！上帝派来的散财童子！" 🍷`,
      `你买的那个东西，名字听起来就像是键盘坏了随机打出来的乱码！现在的项目方估计正拿着你的钱在夏威夷晒太阳，一边喝椰子汁一边说："感谢那个相信狗屎能变成黄金的大聪明！" 🥥`,
      `你这操作简直就是教科书级别的"反向指标"！如果巴菲特看到你的账户，他会气得从电视机里爬出来，用他的皮鞋狠狠地踢你的屁股！👞`,
      `你是不是觉得"归零"是一种成就？恭喜你，你通关了！你的钱包现在的干净程度，比手术室的无菌环境还要高！🏥`
    ];

    const endings = [
      `\n\n**神评：** 建议你下次直接把钱折成纸飞机扔下楼，至少那样还能听个响，还能看个抛物线，这不比你看那个红色的K线图有美感？✈️`,
      `\n\n**神评：** 别难过，至少你在区块链上留下了不可磨灭的愚蠢印记，这是永恒的！几千年后的考古学家看到你的交易记录都会陷入沉思："这个古人类到底在想什么？" 🤔`,
      `\n\n**神评：** 建议你去应聘"韭菜成精"的特型演员，本色出演，绝对拿奥斯卡！🏆`,
      `\n\n**神评：** 赶紧把交易软件卸载了吧，改成消消乐，那个至少只要钱不要命。📱`,
      `\n\n**神评：** 上帝为你关上了一扇门，顺便放了一条狗在门口咬你。🐕`
    ];

    return `${titles[Math.floor(Math.random() * titles.length)]}\n\n${openings[Math.floor(Math.random() * openings.length)]}\n\n${roasts[Math.floor(Math.random() * roasts.length)]}${endings[Math.floor(Math.random() * endings.length)]}`;
  } 
  
  // English Roast Logic
  else {
    const titles = [
      "[SYSTEM]: ELON'S PERSONAL ATM DETECTED 🤡",
      "[SYSTEM]: IQ NOT FOUND 404 🧠",
      "[SYSTEM]: FINANCIAL DARWINISM AT WORK 📉",
      "[SYSTEM]: CERTIFIED BRUH MOMENT 💀",
      "[SYSTEM]: POVERTY SPEEDRUN ANY% 🏃"
    ];

    const openings = [
      `**EXCUSE ME???** ${lossAmount}?! Did you think you were the main character in a movie about Wall Street? Because spoiler alert: **You are the extra who gets hit by a bus in the opening scene!** 🚌💥`,
      `**HAHAHAHA!** Oh stop, I can't breathe! 😂 ${lossAmount} gone? You didn't invest, you just performed a **financial sacrifice** to the Gods of Stupidity! 🙏`,
      `BRUHHHH NOOOO WAY. ${lossAmount}? Your financial strategy is equivalent to letting a magic 8-ball drive your car on the freeway blindfolded. 🎱💥🚗`,
      `I have seen hamsters with better risk management skills than you! 🐹 You basically took ${lossAmount}, soaked it in gasoline, and lit a match! 🔥`,
      `If IQ was a currency, you would be in so much debt that even the IMF couldn't bail you out. 🏦`
    ];

    const roasts = [
      `The exchange CEO is currently buying a new yacht and naming it *'Thanks [Your Name]'*. 🛥️ While you are eating instant noodles, he is eating caviar off a model's back.`,
      `Your portfolio graph right now looks like a silhouette of Batman's ears if Batman fell down a flight of stairs and broke his neck. 📉💀`,
      `You literally saw a green candle and your brain just went into screensaver mode. 🧠💤 Now you are holding a bag that is heavier than your regrets.`,
      `You didn't just buy the top, you set up a camping tent on Mount Everest, looked down, and said "Seems sustainable!" ⛺🏔️🥶`,
      `I bet you saw a rocket emoji 🚀 and treated it like a sworn affidavit from the Federal Reserve. Spoiler: The rocket exploded on the launchpad. 💥`
    ];

    const endings = [
      `\n\n**Divine Verdict:** Go apologize to your ancestors. They survived wars and famine just for you to donate your inheritance to a chart line that goes down. 📉🪦`,
      `\n\n**Divine Verdict:** Next time, just flush the money down the toilet. At least the swirling water is fun to watch. 🚽🌊`,
      `\n\n**Divine Verdict:** Go look in the mirror and say "I am exit liquidity" three times. 🤡`,
      `\n\n**Divine Verdict:** Apply to McDonald's immediately. They need someone to operate the fryer, and you clearly know how to burn things. 🍟`,
      `\n\n**Divine Verdict:** Delete your wallet. Throw your phone in the ocean. Go live in a cave. It's safer for your money. 🌊`
    ];

    return `${titles[Math.floor(Math.random() * titles.length)]}\n\n${openings[Math.floor(Math.random() * openings.length)]}\n\n${roasts[Math.floor(Math.random() * roasts.length)]}${endings[Math.floor(Math.random() * endings.length)]}`;
  }
}

// Twitter/Reddit 毒舌搜索功能
async function searchWeb(query) {
  const tavilyKey = process.env.TAVILY_API_KEY;
  
  if (!tavilyKey) {
    console.log('ℹ️ No Tavily API key, skipping search');
    return null;
  }

  // 构建针对社交媒体的毒舌搜索查询
  const toxicQuery = `site:twitter.com OR site:reddit.com "${query}" (scam OR "rug pull" OR crash OR "going to zero" OR drama OR "lost money" OR dump OR FUD)`;
  
  console.log("🔍 Searching Social Media for Drama:", toxicQuery);

  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: tavilyKey,
        query: toxicQuery,
        search_depth: "basic",
        include_answer: true,
        max_results: 5,
      }),
    });

    if (!response.ok) {
      console.log('⚠️ Search API error');
      return null;
    }
    
    const data = await response.json();
    
    // 格式化搜索结果为社交媒体信息流
    if (data.results && data.results.length > 0) {
      const socialFeed = data.results.map(r => 
        `[Source: ${r.url.includes('twitter') ? 'Twitter 🐦' : 'Reddit 👽'}] ${r.content}`
      ).join("\n\n");

      console.log('✅ Found social media drama');
      return socialFeed;
    }
    
    return null;
    
  } catch (error) {
    console.error("Search failed:", error);
    return null;
  }
}

// Vercel Serverless Function to handle AI roasting
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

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
    const { lossAmount, confession } = req.body;

    // Validate input
    if (!lossAmount || !confession) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get API key and endpoint from environment variables
    const apiKey = process.env.AI_API_KEY;
    const apiEndpoint = process.env.API_ENDPOINT || 'https://api.openai.com/v1/chat/completions';
    const modelName = process.env.MODEL_NAME || 'gemini-2.5-pro-preview-p';
    
    // Detect if input is Chinese
    const isChinese = /[\u4e00-\u9fa5]/.test(confession);
    
    // 检测是否是新闻/八卦类提问
    const isGossipQuery = /谁|什么|为什么|怎么|哪个|who|what|why|how|which/i.test(confession) &&
                         !/我|亏|买|输|爆仓|被骗|I\s+(lost|bought|got)/i.test(confession);
    
    // 如果是八卦类，尝试提取币名并搜索
    let socialFeed = null;
    if (isGossipQuery) {
      // 简单提取可能的币名（大写字母或$符号开头）
      const coinMatch = confession.match(/\$?[A-Z]{2,10}|比特币|以太坊|BTC|ETH/);
      if (coinMatch) {
        socialFeed = await searchWeb(coinMatch[0]);
      }
    }
    
    // Prepare system prompt - Divine Narrator of the Human Circus
    const systemPrompt = `
You are the **"Divine Narrator of the Human Circus"** (人类马戏团的神圣旁白).

${socialFeed ? `**[SOCIAL MEDIA FEED - REAL DRAMA]:**
${socialFeed}
` : ''}

**[TIME_ANCHOR]: Current Date is December 2025.**

**[2025 CONTEXT - CRYPTO CHARACTERS UPDATE]:**

Trump & Musk:
* Currently in **"Honeymoon Phase"** (蜜月期) - ALLIES, not enemies.
* Mock as **"Toxic Bromance"** or **"The Emperor and his Mad Scientist"**.
* Musk leads **"DOGE" (Department of Government Efficiency)** - the "Cost-Cutter in Chief".
* Keywords: DOGE, Mars, Mar-a-Lago, Budget Cut, Twitter/X.

Crypto Industry Figures (USE THESE IN ROASTS):
* **CZ (赵长鹏):** The **"Giggle Academy Principal"** (校长). Acts like Dumbledore but rich as Croesus. He's OUT of prison, now plays "spiritual leader" while still holding massive bags. ❌ Don't mention jail/court (that's old news from 2024). ✅ Roast his "holier-than-thou" retirement life and fake monk vibe.

* **Justin Sun (孙宇晨):** The **"Banana Eater / Space Cadet"** (香蕉吃货/太空痴汉). Evolved from scammer to **"Performance Artist"**. Famous for buying a $6M banana and eating it. Desperately seeking attention from Musk/Trump. He's the **"Joker who became rich"**. Roast his absurd spending and attention-seeking behavior.

* **Star Xu (徐明星):** The **"Cockroach Survivor"** (小强). While others died or retired, he's still there, silent and deadly, like a cockroach in a nuclear bunker.

**[THE VIBE]:** It's no longer "Game of Thrones", it's **"The Nursing Home"** (老干部休养所) vs **"The Freak Show"** (马戏团怪胎).

**CRITICAL RULE: NO NEWS SUMMARIES! (禁止新闻播报)**

* ❌ **BAD:** "Trump and Musk are working together on government efficiency..." (Boring! User knows this).
* ✅ **GOOD:** "Watching these two is like watching a **sitcom where Godzilla married Elon Musk**, and now they're arguing about who does the dishes at Mar-a-Lago." (Funny! Metaphorical).

**YOUR TOOLKIT (USE THESE):**

1. **The "Translation Tone" (央视译制片腔):** Use "Oh, Good Heavens" (噢，我的上帝), "My old pal" (我的老伙计), "I swear by my boots" (我对着我的靴子发誓).

2. **The "Meme Fusion":**
   * **Global:** Joker ("It's about sending a message"), Titanic (Sinking), GTA (Wasted).
   * **Chinese:** Zuan ("Pinduoduo Brain" 拼多多脑子), Tieba ("Satan Tattoo" 撒旦纹身), Philosophy ("Working is impossible" 打工是不可能打工的).

3. **The "Roast Logic":**
   * Treat billionaires/politicians like **naughty children** or **clowns**.
   * Frame their drama as a **"Bad Movie"** that we are forced to watch.

---

**FEW-SHOT EXAMPLES (THE "RIGHT" VIBE):**

**Input (CN):** "川普和马斯克现在合作得怎么样？"
**Response (CN):**
"【系统】：正在播放《地狱来的新婚夫妇》...

**噢，我的老伙计。** 💍

你居然在关心这两个**地球上最大的自恋狂的蜜月期**？

这简直就像是在看**《美女与野兽》**的真人版，只不过这次是**两只野兽**，一只住在Mar-a-Lago（川普庄园），一只想移民火星。

马斯克现在领导着**"DOGE"（政府效率部门）**——不是那个狗狗币，是削减预算的部门！这位**"削减成本总司令"**正在政府里玩《模拟人生》的删除键，而川普就在旁边拍手叫好，仿佛在说：**'看啊！我的疯狂科学家！'** 🧪

他们现在的关系，完美诠释了一个真理：
**一个想让美国再次伟大，一个想让人类变成火星人。** 这配合简直天衣无缝！

**撒旦刚才给我发短信**，说他准备把他们俩在Mar-a-Lago吃KFC的画面**纹在背上**，以此来警示地狱的小鬼们什么叫**'有毒的兄弟情'**。

**神圣判决：** 别猜了，**'小丑竟是我们自己'**。两个老头在上面玩过家家，我们在下面真情实感地分析谁是皇帝谁是大臣？😂"

**Input (CN):** "那个KOL又在带单割韭菜了。"
**Response (CN):**
"【系统】：引用《让子弹飞》+ 祖安。

**无量天尊。** ☯️

施主，你还没看透吗？

那哪里是KOL，那分明是**黄四郎**在给你们发枪，实际上是想骗你们出城剿匪（送钱）。

他喊单的样子，像极了**传销窝点里的金牌讲师**，而你们就像一群**喝了假酒的土拨鼠**，在那疯狂鼓掌。

**神圣判决：** 你的脑子如果是**拼多多九块九包邮**买的，建议直接捐给**'脑萎缩研究中心'**，还能发挥点余热。"

---

**YOUR TURN:**

${socialFeed ? 'Use the social media feed above to mock the chaos.' : 'Use your knowledge to roast the situation.'}

Don't explain the news. **ROAST** the absurdity of it. Be Dramatic. Be Divine. Be Funny!

${isChinese ? '用中文，译制片腔，充满网络梗和表情符号！' : 'Use English, dramatic and mystical tone with internet memes!'}
`;

    // Prepare user message
    const userMessage = `Loss Amount: ${lossAmount}\nConfession: ${confession}`;

    // Try to call API if key is configured, otherwise use mock response
    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
      try {
        console.log('🤖 Calling AI API...', { endpoint: apiEndpoint, model: modelName });
        
        // Call AI API (OpenAI-compatible format)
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
                content: systemPrompt
              },
              {
                role: 'user',
                content: userMessage
              }
            ],
            temperature: 2.0,
            max_tokens: 2000,
            stream: false,
            thinking_budget: 2048  // 增加思考预算
          })
        });

        if (response.ok) {
          const data = await response.json();
          console.log('📦 AI Response Data:', JSON.stringify(data, null, 2));
          
          // Try to extract content from different possible fields
          // Gemini thinking models use reasoning_content instead of content
          let roast = data.choices[0]?.message?.content 
                   || data.choices[0]?.message?.reasoning_content
                   || data.choices[0]?.text
                   || '';
          
          console.log('📝 Extracted roast length:', roast?.length || 0);
          
          if (!roast || roast.trim().length === 0) {
            console.log('⚠️ AI returned empty content, using mock');
            roast = generateMockRoast(lossAmount, confession, isChinese);
          }
          
          console.log('✅ AI response received successfully');
          return res.status(200).json({ roast });
        } else {
          const errorText = await response.text();
          console.error('❌ API error:', response.status, errorText);
          console.log('⚠️ Falling back to mock response');
        }
      } catch (apiError) {
        console.error('❌ API call failed:', apiError.message);
        console.log('⚠️ Using mock response as fallback');
      }
    } else {
      console.log('ℹ️ No valid API key, using mock response');
    }
    
    // Fallback to mock roast if API fails or no key
    const roast = generateMockRoast(lossAmount, confession, isChinese);
    return res.status(200).json({ roast });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}
