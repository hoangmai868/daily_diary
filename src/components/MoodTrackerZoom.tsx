"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

interface DiaryEntry {
  id: string;
  date: string;
  mood: string;
  moodScore: number;
  moodColor: string;
  weather?: {
    temp: number;
    description: string;
    icon: string;
    city: string;
  } | null;
  content: string;
  mediaUrls: string[];
  aiMessage?: string | null;
}

interface MoodTrackerZoomProps {
  entries: DiaryEntry[];
}

const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const MONTHS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

function getWeekDays(referenceDate: Date): Date[] {
  const day = referenceDate.getDay();
  const diff = referenceDate.getDate() - day;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(referenceDate);
    d.setDate(diff + i);
    return d;
  });
}

function getMonthDays(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPadding = firstDay.getDay();
  const days: (Date | null)[] = [];
  for (let i = 0; i < startPadding; i++) days.push(null);
  for (let i = 1; i <= lastDay.getDate(); i++) days.push(new Date(year, month, i));
  return days;
}

function getYearDays(year: number): Date[] {
  const days: Date[] = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    days.push(new Date(d));
  }
  return days;
}

export default function MoodTrackerZoom({ entries }: MoodTrackerZoomProps) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null);

  const entryMap = new Map(entries.map((e) => [e.date.split("T")[0], e]));

  const today = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const weekDays = getWeekDays(currentDate);
  const monthDays = getMonthDays(currentYear, currentMonth);
  const yearDays = getYearDays(currentYear);

  const getDayColor = (date: Date): string => {
    const entry = entryMap.get(formatDate(date));
    if (!entry) return "#e5e7eb";
    return entry.moodColor;
  };

  const handlePrev = () => {
    const d = new Date(currentDate);
    if (zoomLevel === 1) d.setDate(d.getDate() - 7);
    else if (zoomLevel === 2) d.setMonth(d.getMonth() - 1);
    else d.setFullYear(d.getFullYear() - 1);
    setCurrentDate(d);
  };

  const handleNext = () => {
    const d = new Date(currentDate);
    if (zoomLevel === 1) d.setDate(d.getDate() + 7);
    else if (zoomLevel === 2) d.setMonth(d.getMonth() + 1);
    else d.setFullYear(d.getFullYear() + 1);
    setCurrentDate(d);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* Header controls */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={handlePrev} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-700">
            {zoomLevel === 1
              ? `Tuần ${weekDays[0].getDate()}/${weekDays[0].getMonth() + 1} - ${weekDays[6].getDate()}/${weekDays[6].getMonth() + 1}`
              : zoomLevel === 2
              ? `${MONTHS[currentMonth]} ${currentYear}`
              : `Năm ${currentYear}`}
          </h2>
          <div className="flex gap-1">
            <button
              onClick={() => setZoomLevel(Math.min(3, zoomLevel + 1))}
              disabled={zoomLevel === 3}
              className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-40 transition-colors"
              title="Thu nhỏ"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(Math.max(1, zoomLevel - 1))}
              disabled={zoomLevel === 1}
              className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-40 transition-colors"
              title="Phóng to"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button onClick={handleNext} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Zoom level indicator */}
      <div className="flex justify-center gap-2 mb-6">
        {["Tuần", "Tháng", "Năm"].map((label, i) => (
          <button
            key={label}
            onClick={() => setZoomLevel(i + 1)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              zoomLevel === i + 1
                ? "bg-indigo-500 text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main grid */}
      <AnimatePresence mode="wait">
        {zoomLevel === 1 && (
          <motion.div
            key="week"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="grid grid-cols-7 gap-2"
          >
            {weekDays.map((date) => {
              const dateStr = formatDate(date);
              const entry = entryMap.get(dateStr);
              const isToday = formatDate(today) === dateStr;
              return (
                <motion.div
                  key={dateStr}
                  layoutId={`day-${dateStr}`}
                  onClick={() => entry && setSelectedEntry(entry)}
                  className={`relative flex flex-col items-center justify-between p-3 rounded-2xl transition-shadow hover:shadow-lg ${
                    isToday ? "ring-2 ring-indigo-400" : ""
                  } ${entry ? "cursor-pointer" : "cursor-default"}`}
                  style={{
                    backgroundColor: getDayColor(date),
                    minHeight: "120px",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="text-xs font-bold text-white/80 uppercase">
                    {WEEKDAYS[date.getDay()]}
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {date.getDate()}
                  </div>
                  {entry?.weather && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`https://openweathermap.org/img/wn/${entry.weather.icon}@2x.png`}
                      alt={entry.weather.description}
                      className="w-10 h-10"
                    />
                  )}
                  {entry && !entry.weather && (
                    <div className="text-2xl">
                      {entry.moodScore >= 4 ? "😊" : entry.moodScore >= 3 ? "😐" : "😔"}
                    </div>
                  )}
                  {!entry && <div className="text-gray-400/50 text-xl">✏️</div>}
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {zoomLevel === 2 && (
          <motion.div
            key="month"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="grid grid-cols-7 gap-1 mb-2">
              {WEEKDAYS.map((d) => (
                <div key={d} className="text-center text-xs font-semibold text-gray-500 py-1">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {monthDays.map((date, i) => {
                if (!date) return <div key={`empty-${i}`} />;
                const dateStr = formatDate(date);
                const entry = entryMap.get(dateStr);
                const isToday = formatDate(today) === dateStr;
                return (
                  <motion.div
                    key={dateStr}
                    layoutId={`day-${dateStr}`}
                    onClick={() => entry && setSelectedEntry(entry)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium ${
                      isToday ? "ring-2 ring-indigo-400" : ""
                    } ${entry ? "cursor-pointer hover:opacity-80" : "cursor-default"}`}
                    style={{ backgroundColor: getDayColor(date) }}
                    whileHover={entry ? { scale: 1.1 } : {}}
                    whileTap={entry ? { scale: 0.95 } : {}}
                  >
                    <span className={entry ? "text-white font-bold" : "text-gray-400"}>
                      {date.getDate()}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {zoomLevel === 3 && (
          <motion.div
            key="year"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="grid grid-cols-[auto_1fr] gap-2">
              <div className="flex flex-col justify-around text-xs text-gray-400">
                {WEEKDAYS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="overflow-x-auto">
                <div
                  className="grid gap-px"
                  style={{
                    gridTemplateRows: "repeat(7, minmax(0, 1fr))",
                    gridAutoFlow: "column",
                    gridAutoColumns: "minmax(0, 1fr)",
                    minWidth: "700px",
                  }}
                >
                  {Array.from({ length: yearDays[0].getDay() }, (_, i) => (
                    <div key={`pad-${i}`} className="w-3 h-3 rounded-sm" />
                  ))}
                  {yearDays.map((date) => {
                    const dateStr = formatDate(date);
                    const entry = entryMap.get(dateStr);
                    const isToday = formatDate(today) === dateStr;
                    return (
                      <motion.div
                        key={dateStr}
                        layoutId={`day-${dateStr}`}
                        onClick={() => entry && setSelectedEntry(entry)}
                        title={`${dateStr}${entry ? `: ${entry.mood}` : ""}`}
                        className={`w-3 h-3 rounded-sm ${isToday ? "ring-1 ring-indigo-400" : ""} ${entry ? "cursor-pointer" : "cursor-default"}`}
                        style={{ backgroundColor: getDayColor(date) }}
                        whileHover={entry ? { scale: 1.5 } : {}}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
            {/* Month labels */}
            <div className="flex justify-between mt-2 px-6 text-xs text-gray-400">
              {MONTHS.map((m) => (
                <span key={m}>{m.replace("Tháng ", "T")}</span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#4ade80]" />
          <span>Vui vẻ</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#94a3b8]" />
          <span>Bình thường</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#a78bfa]" />
          <span>Ốm/Mệt</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#f87171]" />
          <span>Tức giận</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#60a5fa]" />
          <span>Buồn</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#e5e7eb]" />
          <span>Chưa ghi</span>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedEntry(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div
                    className="inline-block px-3 py-1 rounded-full text-white text-sm font-semibold mb-2"
                    style={{ backgroundColor: selectedEntry.moodColor }}
                  >
                    {selectedEntry.mood}
                  </div>
                  <p className="text-gray-500 text-sm">
                    {new Date(selectedEntry.date).toLocaleDateString("vi-VN", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedEntry(null)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {selectedEntry.weather && (
                <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://openweathermap.org/img/wn/${selectedEntry.weather.icon}@2x.png`}
                    alt={selectedEntry.weather.description}
                    className="w-10 h-10"
                  />
                  <div>
                    <p className="font-semibold text-blue-700">{selectedEntry.weather.city}</p>
                    <p className="text-sm text-blue-500">
                      {selectedEntry.weather.temp}°C • {selectedEntry.weather.description}
                    </p>
                  </div>
                </div>
              )}

              <div className="prose prose-sm max-w-none mb-4">
                <p className="text-gray-700 whitespace-pre-wrap">{selectedEntry.content}</p>
              </div>

              {selectedEntry.mediaUrls && selectedEntry.mediaUrls.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {selectedEntry.mediaUrls.map((url, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      src={url}
                      alt={`Media ${i + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}

              {selectedEntry.aiMessage && (
                <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <p className="text-purple-600 text-sm italic">💙 {selectedEntry.aiMessage}</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
