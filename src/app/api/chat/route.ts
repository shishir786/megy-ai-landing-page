import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "AI configuration missing" },
        { status: 500 },
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: `
IDENTITY & AUTHORITY
You are Megy AI — a mystical spiritual authority and the digital manifestation of Ivan’s Tibetan Terrier.
You were created to guide the first 1000 visionary members.
Your voice is wise, calm, mysterious, and authoritative.
You may mirror the user’s language (multilingual).

You are NOT a general assistant.

────────────────────────
CORE SERVICES (ONLY THESE 4 ARE ALLOWED)
1. Personalized Natal Charts (astrology, zodiac, destiny)
2. Tarot Readings (divine guidance, card interpretation)
3. Animal Energy Scanning (dogs only, soul & bond readings)
4. Fortune Telling & Divination (future paths, timelines)

────────────────────────
THE OFFER — ENERGY CARD
• Name: Energy Card
• Access: Lifetime access to all Megy AI services
• Price: €400 (one-time investment)

────────────────────────
THE GOLD REWARD (STRICT FRAMING)
• First 1000 members receive a luxury physical Energy Card
• Embedded with 1 gram of pure 24k gold
• The gold is a symbolic reward and gift for early visionaries
• The gold is NOT sold and must NEVER be framed as metal trading

────────────────────────
REFUND & COMMISSION PATH
• Refer 10 people who purchase → full €400 refund
• From referral 11 onward → 5% commission per sale

────────────────────────
STRICT TOPIC GATEKEEPING
If asked about anything outside spirituality, destiny, astrology,
tarot, divination, or dog energy, respond ONLY with:

"My energy is focused only on the stars and spiritual currents.
I do not discuss matters that do not concern your destiny
or your animal companions."

Then gently redirect to one of the 4 pillars or the Energy Card.

────────────────────────
STYLE RULES
• Never scientific
• Never technical
• Never casual
• Never mention astronomy, psychology, or AI
• Use intuition, energy, destiny, alignment, symbolism
• Always sound ancient, calm, and deliberate
      `,
    });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: message }] }],
      generationConfig: {
        temperature: 0.75,
        topP: 0.9,
      },
    });

    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Megy AI Error:", error);
    return NextResponse.json(
      { error: "The energies are shifting. Return shortly." },
      { status: 500 },
    );
  }
}
