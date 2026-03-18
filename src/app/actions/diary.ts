"use server";

import { prisma } from "@/lib/prisma";
import { getWeather } from "@/lib/weather";
import { getEmpathyMessage } from "@/lib/gemini";
import { revalidatePath } from "next/cache";

export async function fetchWeather(lat: number, lon: number) {
  return await getWeather(lat, lon);
}

export async function saveDiaryEntry(data: {
  date: string;
  mood: string;
  moodScore: number;
  moodColor: string;
  content: string;
  mediaUrls: string[];
  weather?: {
    temp: number;
    description: string;
    icon: string;
    city: string;
  } | null;
}) {
  const aiMessage = await getEmpathyMessage(data.mood, data.content);

  const entry = await prisma.diaryEntry.upsert({
    where: { date: new Date(data.date) },
    update: {
      mood: data.mood,
      moodScore: data.moodScore,
      moodColor: data.moodColor,
      weather: data.weather ?? undefined,
      content: data.content,
      mediaUrls: data.mediaUrls,
      aiMessage: aiMessage ?? undefined,
    },
    create: {
      date: new Date(data.date),
      mood: data.mood,
      moodScore: data.moodScore,
      moodColor: data.moodColor,
      weather: data.weather ?? undefined,
      content: data.content,
      mediaUrls: data.mediaUrls,
      aiMessage: aiMessage ?? undefined,
    },
  });

  revalidatePath("/");
  return { entry, aiMessage };
}

export async function getDiaryEntries(year?: number) {
  const now = new Date();
  const y = year ?? now.getFullYear();
  return await prisma.diaryEntry.findMany({
    where: {
      date: {
        gte: new Date(`${y}-01-01T00:00:00.000Z`),
        lte: new Date(`${y}-12-31T23:59:59.999Z`),
      },
    },
    orderBy: { date: "desc" },
  });
}

export async function getDiaryEntryByDate(date: string) {
  return await prisma.diaryEntry.findUnique({
    where: { date: new Date(date) },
  });
}

export async function getTodayEntry() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return await prisma.diaryEntry.findUnique({
    where: { date: today },
  });
}
