import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { AiTone } from "@/lib/plans";
import {
  buildSystemPrompt,
  buildUserPrompt,
  generateSmartDemoResponse,
} from "@/lib/aiEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const moduleId = Number(body.moduleId);
    const tone: AiTone = body.tone || "bm_santai";
    const inputs: Record<string, string> = body.inputs || {};

    if (!moduleId || moduleId < 1 || moduleId > 10) {
      return NextResponse.json(
        { error: "Invalid moduleId (must be 1–10)" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      const candidateModels = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
      const ai = new GoogleGenAI({ apiKey });

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: buildUserPrompt(moduleId, inputs),
            config: {
              systemInstruction: buildSystemPrompt(moduleId, tone),
              temperature: 0.75,
            },
          });

          const text = response.text;
          if (text && text.trim().length > 0) {
            return NextResponse.json({
              output: text,
              mode: "live",
              model: modelName,
            });
          }
        } catch (aiErr) {
          console.error(`Gemini model ${modelName} error:`, aiErr);
        }
      }
    }

    // Smart Demo Fallback when GEMINI_API_KEY is not configured yet
    const demoOutput = generateSmartDemoResponse(moduleId, inputs, tone);
    return NextResponse.json({
      output: demoOutput,
      mode: "demo",
      model: "fz-smart-demo",
    });
  } catch (err) {
    console.error("AI generate route error:", err);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
