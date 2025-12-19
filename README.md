# ⚠ PROOF OF SIN PROTOCOL ⚠

A Cyberpunk/Gothic styled "Crypto Confessional Booth" where users confess their crypto losses and receive savage roasts from an AI-powered Cyber Priest.

## 🎨 Features

- **Dark Cyberpunk UI**: CRT scanline effects, neon green/red color scheme, monospace fonts
- **AI-Powered Roasting**: Uses Google Gemini AI to generate personalized crypto roasts
- **Bilingual Support**: Automatically detects Chinese input and responds accordingly
- **Typewriter Effect**: Results appear with a classic terminal typing animation
- **Serverless Architecture**: Built with Vercel serverless functions for easy deployment

## 🚀 Quick Start

### Prerequisites

- Node.js (optional, for local development)
- A Vercel account (optional)
- Google Gemini API key

### Local Development

1. Clone or download this project

2. Install Vercel CLI (if not already installed):
```bash
npm install -g vercel
```

3. Create a `.env` file in the root directory (copy from env.template):
```
AI_API_KEY=your_gemini_api_key_here
API_ENDPOINT=https://api.openai.com/v1/chat/completions
MODEL_NAME=gemini-2.5-pro-preview-p
```

4. Run the development server:
```bash
npm start
```
Or use Vercel CLI:
```bash
vercel dev
```

5. Open your browser and navigate to `http://localhost:3000`

### Deploy to Vercel

#### Method 1: Via Vercel CLI

1. Login to Vercel:
```bash
vercel login
```

2. Deploy the project:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add: `AI_API_KEY` = `your_gemini_api_key`
   - Add: `API_ENDPOINT` = `your_api_endpoint` (optional)
   - Add: `MODEL_NAME` = `gemini-2.5-pro-preview-p` (optional)

4. Redeploy for changes to take effect:
```bash
vercel --prod
```

#### Method 2: Via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Go to [vercel.com](https://vercel.com) and click "New Project"

3. Import your repository

4. Add environment variables:
   - Key: `AI_API_KEY`, Value: Your Gemini API key
   - Key: `API_ENDPOINT`, Value: Your API endpoint (optional)
   - Key: `MODEL_NAME`, Value: gemini-2.5-pro-preview-p (optional)

5. Click "Deploy"

## 📁 Project Structure

```
/root
  ├── index.html       # Frontend UI with Cyberpunk styling
  ├── package.json     # Project dependencies and scripts
  ├── vercel.json      # Vercel deployment configuration
  ├── .gitignore       # Git ignore rules
  ├── README.md        # This file
  └── /api
       └── roast.js    # Serverless function for AI processing
```

## 🎮 How to Use

1. Open the website
2. Enter your total crypto loss amount (e.g., $5000)
3. Write your confession about what happened
4. Click "FORGIVE ME FATHER"
5. Watch the Cyber Priest roast your crypto sins
6. Receive your "Absolution Ticket" (aka savage roast)

## 🛠 Tech Stack

- **Frontend**: Pure HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js (Vercel Serverless Functions or Local Server)
- **AI**: Google Gemini (via OpenAI-compatible API)
- **Hosting**: Vercel or Local
- **Design**: Cyberpunk/Gothic Terminal Style

## 🔑 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `AI_API_KEY` | Your Gemini API key | Yes | - |
| `API_ENDPOINT` | API endpoint URL | No | https://api.openai.com/v1/chat/completions |
| `MODEL_NAME` | Gemini model name | No | gemini-2.5-pro-preview-p |

Recommended models:
- `gemini-3-pro-preview-h`
- `gemini-3-pro-preview-u`
- `gemini-2.5-pro-preview-p`

## 🎨 Design Features

- **CRT Effect**: Authentic scanline overlay with flicker animation
- **Neon Colors**: Green (#00ff41) for text, Red (#ff0033) for warnings
- **ASCII Art**: Retro tombstone/grave marker
- **Typewriter Animation**: Classic terminal text effect
- **Glowing Text**: Pulsing neon glow on headings
- **Responsive Design**: Works on mobile and desktop

## 🔧 Customization

### Change AI Model
Edit `api/roast.js` and modify the `model` parameter in the API call.

### Adjust AI Personality
Modify the `systemPrompt` variable in `api/roast.js` to change how the AI responds.

### Change Colors
Edit the CSS variables in `index.html`:
- Background: `#050505`
- Primary color: `#00ff41` (neon green)
- Accent color: `#ff0033` (red)

### Modify ASCII Art
Replace the `<pre class="ascii-art">` content in `index.html` with your own ASCII design.

## 📝 License

MIT License - Feel free to use and modify as you wish!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⚠️ Disclaimer

This is a satirical project for entertainment purposes. Always invest responsibly and never invest more than you can afford to lose.

---

**Built with 💀 by a fellow Crypto Degen**

*"In the blockchain we trust, in the memes we cope."*
