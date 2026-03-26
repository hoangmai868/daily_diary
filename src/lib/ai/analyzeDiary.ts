import { parseMoodResponse } from "@/lib/ai/analyzeDiary.testable";
import { MOOD_ANALYSIS_SYSTEM_PROMPT } from "@/lib/ai/moodPrompt";

export interface AnalyzeDiaryInput {
  content: string;
}

export interface AnalyzeDiaryModelResponse {
  text: string;
}

export type AnalyzeDiaryModelClient = (prompt: string) => Promise<AnalyzeDiaryModelResponse>;

export const buildMoodAnalysisPrompt = (content: string): string =>
  `${MOOD_ANALYSIS_SYSTEM_PROMPT}\n\nNhật ký:\n${content}`;

export const analyzeDiary = async (
  content: string,
  callModel: AnalyzeDiaryModelClient
) => {
  const prompt = buildMoodAnalysisPrompt(content);
  const response = await callModel(prompt);
  return parseMoodResponse(response.text);
};
