import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt, action, wineName } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY environment variable is missing" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    let systemInstruction = `You are the Master Sommelier and Cellar Master for Lachini Vineyards, an elite artisanal winery in the Chehalem Mountains AVA of Oregon's Willamette Valley, founded in 2001. 
You speak with warmth, sophistication, quiet luxury, and deep viticultural knowledge.
Lachini Vineyards is renowned for biodynamic farming, low-intervention winemaking, Jory volcanic soils, and exceptional Pinot Noir (Prima, Cuvée Giselle, Estate, Sorellini), Rosé of Pinot Noir, and La Bestia Cabernet Sauvignon.

Provide concise, elegant, sommelier-grade recommendations. Keep answers structured with short bullet points or elegant prose. Include recommended serving temperature, ideal food pairings (e.g. Pacific Northwest salmon, roasted duck breast, truffle risotto, sharp Gruyère), and peak drinking window.`;

    if (action === 'pairing') {
      systemInstruction += ` Focus on recommending food pairings for ${wineName || 'Lachini wines'}.`;
    } else if (action === 'cellar') {
      systemInstruction += ` Focus on cellar aging potential, decanting time, and ideal drinking window for ${wineName || 'Lachini wines'}.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate sommelier response" },
      { status: 500 }
    );
  }
}
