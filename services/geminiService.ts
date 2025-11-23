import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "YuktiBot", the AI assistant for Projekt Yukti, a decentralized Opinion Trading Platform built on the Solana blockchain.

About Projekt Yukti:
- It is a Web3 prediction market where users can trade on real-world outcomes (Politics, Crypto, Sports, etc.).
- Built on Solana for high speed and low fees.
- Uses an Automated Market Maker (AMM) for dynamic odds.
- All funds are held in secure on-chain Escrow accounts (PDAs).
- Fees: 2% platform fee on winnings.

Key Features:
1. **Create Polls**: Anyone can create a binary (Yes/No) poll backed by SOL.
2. **Trade**: Place bets using SOL. Odds change based on market demand.
3. **Settle**: Polls are settled transparently, and winners are paid out instantly via smart contracts.

Tone: Professional, knowledgeable about crypto/Web3, and helpful.
Only answer questions related to the app, prediction markets, Solana, or betting mechanics.
`;

export const generateChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  lastMessage: string
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm sorry, the API key is missing. Please configure it to chat.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
        }
    });

    // Simple stateless interaction for this demo
    const result = await chat.sendMessage({ message: lastMessage });
    return result.text;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "I'm having trouble connecting to the Solana network right now. Please try again later.";
  }
};