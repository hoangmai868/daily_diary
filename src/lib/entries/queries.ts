import { prisma } from "@/lib/prisma";

const DAYS_FOR_HEATMAP = 365;

function getHeatmapStartDate(): Date {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (DAYS_FOR_HEATMAP - 1));
  return start;
}

export interface HeatmapEntry {
  id: string;
  mood: string;
  moodColor: string;
  weather: string;
  weatherColor: string;
  summary: string | null;
  createdAt: Date;
}

export async function getEntriesForHeatmap(userId: string): Promise<HeatmapEntry[]> {
  const startDate = getHeatmapStartDate();
  return prisma.entry.findMany({
    where: {
      userId,
      createdAt: { gte: startDate },
    },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      mood: true,
      moodColor: true,
      weather: true,
      weatherColor: true,
      summary: true,
      createdAt: true,
    },
  });
}
