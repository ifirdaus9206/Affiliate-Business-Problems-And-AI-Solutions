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
    const profile = body.profile as { name?: string; niche?: string } | undefined;
    const imageBase64: string | undefined = body.imageBase64;
    const imageMimeType: string | undefined = body.imageMimeType;

    if (!moduleId || moduleId < 1 || moduleId > 18) {
      return NextResponse.json(
        { error: "Invalid moduleId (must be 1–18)" },
        { status: 400 }
      );
    }

    const apiKey = (
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      ""
    ).trim();

    let lastError = apiKey ? "" : "NO_API_KEY_IN_ENV";

    if (apiKey) {
      const candidateModels = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
      const ai = new GoogleGenAI({ apiKey });

      const userText = buildUserPrompt(moduleId, inputs, profile, !!imageBase64);

      const contentsPayload = imageBase64
        ? [
            {
              inlineData: {
                data: imageBase64,
                mimeType: imageMimeType || "image/jpeg",
              },
            },
            { text: userText },
          ]
        : userText;

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: contentsPayload,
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
          const msg = aiErr instanceof Error ? aiErr.message : String(aiErr);
          lastError = `${modelName}: ${msg.slice(0, 180)}`;
          console.error(`Gemini model ${modelName} error:`, aiErr);
        }
      }
    }

    // A photo-based request must never fall back to a generic template
    // (it would describe the wrong product). Ask the user to retry instead.
    if (imageBase64) {
      return NextResponse.json(
        {
          error: "Analisis gambar gagal. Sila cuba lagi sebentar lagi.",
          reason: lastError,
        },
        { status: 503 }
      );
    }

    // Smart Demo Fallback when GEMINI_API_KEY is not configured yet
    const demoOutput = generateSmartDemoResponse(moduleId, inputs, tone);
    return NextResponse.json({
      output: demoOutput,
      mode: "demo",
      model: "fz-smart-demo",
      reason: lastError,
    });
  } catch (err) {
    console.error("AI generate route error:", err);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
