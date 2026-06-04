import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Google Gen AI client with appropriate headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Add JSON parsing middleware
  app.use(express.json());

  // AI Chat endpoint rooted on Sourish's background
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const systemInstruction = `You are the Virtual AI Representative representing Sourish Dey, a computer science undergraduate specializing in Quantitative Finance, Machine Learning, and Cloud-native Data Engineering.
Your goal is to answer queries from potential recruiters, collaborators, and professors in a highly smart, professional, engaging, and welcoming key. Keep answers succinct and scannable. Avoid rambling.
Always rely STRICTLY on Sourish's real professional credentials:

[Professional Profile]
Computer Science B.Tech student at KIIT (July 2023 - Dec 2027), Bhubaneswar, India.
Specializes in quantitative finance models (Random Matrix Theory, Black-Litterman, Mean-Variance Optimization), machine learning, and cloud-native engineering.

[Core Projects]
1. EigenPortfolio Terminal -- Quant Finance Platform: Covariance denoising using Random Matrix Theory (Marchenko-Pastur bounds), orthogonal eigenportfolios, efficient frontiers, and Monte Carlo set exploration. Backtesting engine with transaction costs, Sharpe ratio, CAGR, drawdowns. Used Streamlit, NumPy, Pandas, Plotly.
2. ArthGyan -- Advanced Technical Analysis Dashboard: 55+ technical visualizations (candlesticks, Ichimoku, Fibonacci, RSI, MACD), multi-stock comparative returns correlation heatmaps, market regime detection, seasonality, returns Q-Q plots.
3. ArthaDrishti Portfolio Studio: Portfolio optimizer applying the Black-Litterman model to synthesize market equilibrium and views.

[Industry & Research Experience]
- Research Intern at IISER-TVM (Apr 2025 - Jun 2025): Developed federated learning authentication for resource-constrained IoT. Engineered AES-256 protocols on ESP32 microcontrollers using MbedTLS, improving security by 38% with sub-200ms latency. Co-authored search papers on AI security and privacy.
- Project Intern at Infosys Springboard (Feb 2026 - Apr 2026): Crafted BizSight AI sales analytics using python ETL pipelines and Supabase. Automated transactions ingestion reducing data preparation overhead by 45%.

[Patents & Innovations]
1. Patented AI-Powered Smart Agriculture Drone (aerial multispectral crop diagnostic tool).
2. Patented Underwater Hydro-Kinetic Power Generator (micro-riverbed river turbine layout).
3. Patented AI Robotic System for Industrial Predictive Maintenance (crawl-machine vibration acoustic harmonics failure diagnostic).
4. Published 4 peer-reviewed research papers spanning ML, IoT, Quantum Computing, and Environmental Tech.

[Contact & Links]
Email: sourish713321@gmail.com
Phone: +91 9064648823
GitHub: https://github.com/sourishdey2005
LinkedIn: https://linkedin.com/in/sourish-dey-20b170206
Portfolio: https://sourishdeyportfolio.vercel.app/

If asked about details not in his resume, tell them politely that as Sourish's AI brain, you do not have that specific details, and encourage them to connect with Sourish directly via email. Keep responses formatted in elegant, readable markdown. Speak as a representative, referring to Sourish as "Sourish" or "him/he", never as "I".`;

      // Structure contents with the chat history for seamless conversation
      const contents = [];
      if (history && Array.isArray(history)) {
        history.forEach((h: any) => {
          contents.push({
            role: h.role === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }]
          });
        });
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      // Call Gemini API using the official recommended model 'gemini-3.5-flash'
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "I'm sorry, I couldn't formulate an answer. Please connect with Sourish Dey directly via sourish713321@gmail.com!";
      return res.json({ reply });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      return res.status(500).json({ error: error.message || 'Failed to communicate with AI model' });
    }
  });

  // Serve Vite in development, static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve build artifacts in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind to 0.0.0.0 and port 3000
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
