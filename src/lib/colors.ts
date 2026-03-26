import { Cloud, CloudLightning, CloudRain, Sun } from "lucide-react";

export const MOODS = {
  happy: {
    label: "Vui vẻ",
    hex: "#FBBF24",
    tailwind: "bg-amber-400 text-amber-950",
  },
  calm: {
    label: "Bình yên",
    hex: "#34D399",
    tailwind: "bg-emerald-400 text-emerald-950",
  },
  neutral: {
    label: "Bình thường",
    hex: "#A1A1AA",
    tailwind: "bg-zinc-400 text-zinc-950",
  },
  sad: {
    label: "Buồn",
    hex: "#60A5FA",
    tailwind: "bg-sky-400 text-sky-950",
  },
  angry: {
    label: "Tức giận",
    hex: "#F87171",
    tailwind: "bg-rose-400 text-rose-950",
  },
} as const;

export const WEATHER_TYPES = {
  sunny: {
    label: "Nắng",
    hex: "#FCD34D",
    tailwind: "bg-amber-300 text-amber-950",
    icon: Sun,
  },
  cloudy: {
    label: "Nhiều mây",
    hex: "#94A3B8",
    tailwind: "bg-slate-400 text-slate-950",
    icon: Cloud,
  },
  rainy: {
    label: "Mưa",
    hex: "#60A5FA",
    tailwind: "bg-blue-400 text-blue-950",
    icon: CloudRain,
  },
  stormy: {
    label: "Giông",
    hex: "#A78BFA",
    tailwind: "bg-violet-400 text-violet-950",
    icon: CloudLightning,
  },
} as const;

export type MoodKey = keyof typeof MOODS;
export type WeatherKey = keyof typeof WEATHER_TYPES;
