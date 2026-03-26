import { z } from "zod";

import { MOODS, MoodKey } from "@/lib/colors";

export interface MoodAnalysisResult {
  mood: MoodKey;
  color: string;
  summary: string;
}

export const NEUTRAL_FALLBACK: MoodAnalysisResult = {
  mood: "neutral",
  color: "#A3A3A3",
  summary: "Tâm trạng ổn định.",
};

export const moodResponseSchema = z.object({
  mood: z.string(),
  color: z.string(),
  summary: z.string(),
});

const moodKeys = Object.keys(MOODS) as MoodKey[];

const normalizeHex = (value: string): string => value.trim().toUpperCase();

const isValidHex = (value: string): boolean => /^#[0-9A-F]{6}$/.test(value);

export const parseMoodResponse = (raw: string): MoodAnalysisResult => {
  const jsonString = raw.trim();
  if (!jsonString.startsWith("{") || !jsonString.endsWith("}")) {
    return NEUTRAL_FALLBACK;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    return NEUTRAL_FALLBACK;
  }

  const result = moodResponseSchema.safeParse(parsed);
  if (!result.success) {
    return NEUTRAL_FALLBACK;
  }

  const moodRaw = String(result.data.mood).trim().toLowerCase() as MoodKey;
  if (!moodKeys.includes(moodRaw)) {
    return NEUTRAL_FALLBACK;
  }

  const expectedHex = normalizeHex(MOODS[moodRaw].hex);
  const providedHex = normalizeHex(String(result.data.color));
  if (!isValidHex(providedHex) || providedHex !== expectedHex) {
    return NEUTRAL_FALLBACK;
  }

  const summary = String(result.data.summary).trim();
  if (!summary) {
    return NEUTRAL_FALLBACK;
  }

  return {
    mood: moodRaw,
    color: expectedHex,
    summary,
  };
};
