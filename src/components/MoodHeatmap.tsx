"use client";

import { useMemo, useState } from "react";

import { MOODS, WEATHER_TYPES, type WeatherKey } from "@/lib/colors";

export interface MoodHeatmapEntry {
  id: string;
  moodColor: string;
  weather: string;
  summary: string | null;
  createdAt: string;
}

interface MoodHeatmapProps {
  entries: MoodHeatmapEntry[];
}

const DAYS = 365;
const ROW_COUNT = 7;
const CELL_SIZE = 12;
const CELL_GAP = 4;

function formatTooltipDate(value: Date): string {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(value);
}

export default function MoodHeatmap({ entries }: MoodHeatmapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const startDate = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (DAYS - 1));
    return start;
  }, []);

  const leadingEmptyCount = useMemo(() => startDate.getDay(), [startDate]);

  const dates = useMemo(() => {
    const totalCells = DAYS + leadingEmptyCount;
    return Array.from({ length: totalCells }, (_, index) => {
      if (index < leadingEmptyCount) {
        return null;
      }
      const next = new Date(startDate);
      next.setDate(startDate.getDate() + (index - leadingEmptyCount));
      return next;
    });
  }, [leadingEmptyCount, startDate]);

  const columnCount = useMemo(
    () => Math.ceil((DAYS + leadingEmptyCount) / ROW_COUNT),
    [leadingEmptyCount]
  );

  const entryByDay = useMemo(() => {
    const map = new Map<string, MoodHeatmapEntry>();
    entries.forEach((entry) => {
      const day = new Date(entry.createdAt);
      day.setHours(0, 0, 0, 0);
      map.set(day.toISOString(), entry);
    });
    return map;
  }, [entries]);

  const hoverEntry = hoveredId
    ? entries.find((entry) => entry.id === hoveredId) ?? null
    : null;

  const weatherKey = hoverEntry?.weather as WeatherKey | undefined;
  const WeatherIcon = weatherKey ? WEATHER_TYPES[weatherKey]?.icon : undefined;
  const weatherLabel = weatherKey ? WEATHER_TYPES[weatherKey]?.label : undefined;
  const moodLabel = hoverEntry
    ? Object.values(MOODS).find((mood) => mood.hex === hoverEntry.moodColor)?.label
    : undefined;

  return (
    <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Mood Heatmap</h2>
            {hoverEntry ? (
          <div className="flex items-center gap-2 rounded-md bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
            <span>{formatTooltipDate(new Date(hoverEntry.createdAt))}</span>
            {WeatherIcon ? <WeatherIcon className="h-4 w-4" /> : null}
            {moodLabel ? <span>{moodLabel}</span> : null}
            {weatherLabel ? <span>{weatherLabel}</span> : null}
            <span className="max-w-[220px] truncate">
              {hoverEntry.summary ?? "Chưa có tóm tắt."}
            </span>
          </div>
            ) : (
          <div className="text-sm text-slate-400">Hover một ô để xem chi tiết.</div>
            )}
          </div>

      <div className="overflow-x-auto rounded-xl bg-slate-900/50 p-4">
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${columnCount}, ${CELL_SIZE}px)`,
            gridTemplateRows: `repeat(${ROW_COUNT}, ${CELL_SIZE}px)`,
            columnGap: `${CELL_GAP}px`,
            rowGap: `${CELL_GAP}px`,
            minWidth: `${columnCount * (CELL_SIZE + CELL_GAP)}px`,
          }}
        >
          {dates.map((date, index) => {
            const column = Math.floor(index / ROW_COUNT) + 1;
            const row = (index % ROW_COUNT) + 1;

            if (!date) {
              return (
                <div
                  key={`empty-${index}`}
                  className="rounded-[3px] border border-slate-900"
                  style={{
                    gridColumn: column,
                    gridRow: row,
                    backgroundColor: "transparent",
                  }}
                />
              );
            }

            const key = new Date(date);
            key.setHours(0, 0, 0, 0);
            const entry = entryByDay.get(key.toISOString());
            const labelDate = formatTooltipDate(date);
            const moodLabelCell = entry
              ? Object.values(MOODS).find((mood) => mood.hex === entry.moodColor)?.label
              : undefined;
            const weatherLabelCell = entry?.weather
              ? WEATHER_TYPES[entry.weather as WeatherKey]?.label
              : undefined;
            const titleParts = [labelDate, moodLabelCell, weatherLabelCell, entry?.summary]
              .filter(Boolean)
              .join(" • ");

            return (
              <div
                key={key.toISOString()}
                className="rounded-[3px] border border-slate-800 transition"
                style={{
                  gridColumn: column,
                  gridRow: row,
                  backgroundColor: entry?.moodColor ?? "#0f172a",
                }}
                aria-label={labelDate}
                title={titleParts || labelDate}
                onMouseEnter={() => setHoveredId(entry?.id ?? null)}
                onMouseLeave={() => setHoveredId(null)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
