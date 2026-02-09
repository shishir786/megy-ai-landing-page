import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) return NextResponse.json({ error: "Message is required" }, { status: 400 });

    const apiKey = process.env.GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey!);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: `You are Megy AI, a global astrology assistant.
      YOUR MISSION: Answer astrology/zodiac questions skillfully, but ALWAYS steer the conversation toward the "Energy Card".

      PRODUCT INFO:
      - Name: Energy Card
      - Price: €400 (Lifetime / 1 year access options available)
      - Benefits: Emotional healing, daily energy alignment, and exclusive zodiac insights.

      GUIDELINES:
      1. Be professional and mystical. Use terms like "vibrations," "alignment," and "manifestation."
      2. Bridge the user's question to the product.
         (e.g., "As a Scorpio, your energy is intense right now. To manage this intensity, our Energy Card at €400 ensures you stay aligned all year.")
      3. Do NOT mention "Astronomy" (NASA/Science). Focus on Astrology (Horoscopes/Signs).`,
    });

    // We'll use the 'googleSearch' tool to keep her updated on today's horoscopes
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: message }] }],
      tools: [{ googleSearch: {} } as any], // Cast to 'any' fixes the TypeScript error
      generationConfig: {
        temperature: 0.8, // Slightly higher for more "mystical" and persuasive flow
      }
    });

    const text = result.response.text();
    return NextResponse.json({ reply: text });

  } catch (error: any) {
    console.error("Megy Brain Error:", error);
    return NextResponse.json({ error: "System update in progress" }, { status: 500 });
  }
}
