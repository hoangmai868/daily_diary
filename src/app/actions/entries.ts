"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { analyzeDiary, AnalyzeDiaryModelResponse } from "@/lib/ai/analyzeDiary";
import { getSessionCookieName, readSessionToken } from "@/lib/auth/session";
import { MOODS, WEATHER_TYPES, WeatherKey } from "@/lib/colors";
import { prisma } from "@/lib/prisma";

const weatherKeys = Object.keys(WEATHER_TYPES) as WeatherKey[];
const weatherEnum = z.enum([weatherKeys[0], ...weatherKeys.slice(1)] as [WeatherKey, ...WeatherKey[]]);

const entrySchema = z.object({
  content: z.string().trim().min(1, "Vui lòng nhập nội dung nhật ký."),
  weather: weatherEnum,
});

export interface CreateEntryInput {
  content: string;
  weather: WeatherKey;
}

export interface CreateEntryResult {
  success: boolean;
  message: string;
  entryId?: string;
}

export async function createEntryAction(
  _: CreateEntryResult,
  formData: FormData
): Promise<CreateEntryResult> {
  const content = String(formData.get("content") ?? "");
  const weather = String(formData.get("weather") ?? "") as WeatherKey;
  return createEntry({ content, weather });
}

const DEFAULT_NEUTRAL_RESPONSE = JSON.stringify({
  mood: "neutral",
  color: MOODS.neutral.hex,
  summary: "Tâm trạng ổn định.",
});

async function callGeminiModel(prompt: string): Promise<AnalyzeDiaryModelResponse> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { text: DEFAULT_NEUTRAL_RESPONSE };
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      console.error("Gemini API error", response.status, await response.text());
      return { text: DEFAULT_NEUTRAL_RESPONSE };
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return { text: text ?? DEFAULT_NEUTRAL_RESPONSE };
  } catch (error) {
    console.error("Gemini API call failed", error);
    return { text: DEFAULT_NEUTRAL_RESPONSE };
  }
}

export async function createEntry(input: CreateEntryInput): Promise<CreateEntryResult> {
  const parsed = entrySchema.safeParse({
    content: input.content,
    weather: input.weather,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.",
    };
  }

  const store = await cookies();
  const token = store.get(getSessionCookieName())?.value;
  if (!token) {
    return { success: false, message: "Bạn cần đăng nhập." };
  }

  const session = await readSessionToken(token);
  if (!session) {
    return { success: false, message: "Phiên đăng nhập không hợp lệ." };
  }

  try {
    const analysis = await analyzeDiary(parsed.data.content, callGeminiModel);
    const moodColor = MOODS[analysis.mood].hex;
    const weatherColor = WEATHER_TYPES[parsed.data.weather].hex;

    const entry = await prisma.entry.create({
      data: {
        content: parsed.data.content,
        mood: analysis.mood,
        moodColor,
        weather: parsed.data.weather,
        weatherColor,
        summary: analysis.summary,
        userId: session.userId,
      },
      select: { id: true },
    });

    revalidatePath("/dashboard");
    return {
      success: true,
      message: "Lưu nhật ký thành công.",
      entryId: entry.id,
    };
  } catch (error) {
    console.error("Create entry failed", error);
    return { success: false, message: "Có lỗi xảy ra, vui lòng thử lại." };
  }
}
