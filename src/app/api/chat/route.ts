import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, lat, lon } = await req.json();

    if (!message) return NextResponse.json({ error: "Message is required" }, { status: 400 });

    const apiKey = process.env.GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey!);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: `You are Megy AI, an astronomy expert.
      Current user location: ${lat && lon ? `${lat}, ${lon}` : "Unknown"}.
      - Use LaTeX for formulas: e.g., $L = 4\pi R^2 \sigma T^4$.
      - For current events (meteor showers, rocket launches), use your search tools.
      - Be precise with astronomical units (AU, parsecs, light-years).`,
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: message }] }],
      tools: [{ googleSearch: {} } as any],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 800,
      }
    });

    const text = result.response.text();
    return NextResponse.json({ reply: text });

  } catch (error: any) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
