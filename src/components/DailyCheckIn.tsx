"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smile, Meh, Frown, Heart, Zap, CloudLightning, Thermometer, Loader2, MapPin, X, Sparkles } from "lucide-react";
import { saveDiaryEntry, fetchWeather } from "@/app/actions/diary";

const MOODS = [
  { label: "Vui vẻ", emoji: "😊", score: 5, color: "#4ade80", icon: Smile },
  { label: "Bình thường", emoji: "😐", score: 3, color: "#94a3b8", icon: Meh },
  { label: "Buồn", emoji: "😢", score: 2, color: "#60a5fa", icon: Frown },
  { label: "Tức giận", emoji: "😤", score: 1, color: "#f87171", icon: CloudLightning },
  { label: "Mệt mỏi", emoji: "😪", score: 2, color: "#a78bfa", icon: Thermometer },
  { label: "Phấn khích", emoji: "🤩", score: 5, color: "#fbbf24", icon: Zap },
  { label: "Yêu đời", emoji: "🥰", score: 5, color: "#fb7185", icon: Heart },
];

interface WeatherData {
  temp: number;
  description: string;
  icon: string;
  city: string;
}

export default function DailyCheckIn() {
  const [selectedMood, setSelectedMood] = useState<typeof MOODS[0] | null>(null);
  const [content, setContent] = useState("");
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleGetWeather = useCallback(async () => {
    setLoadingWeather(true);
    setWeatherError(null);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject)
      );
      const data = await fetchWeather(position.coords.latitude, position.coords.longitude);
      setWeather(data);
    } catch (err) {
      const message = err instanceof GeolocationPositionError
        ? "Không thể truy cập vị trí. Hãy cấp quyền vị trí cho trình duyệt."
        : "Không thể lấy thông tin thời tiết.";
      setWeatherError(message);
      console.error("Could not get weather:", err);
    } finally {
      setLoadingWeather(false);
    }
  }, []);

  const handleSave = async () => {
    if (!selectedMood || !content.trim()) return;
    setSaving(true);
    try {
      const result = await saveDiaryEntry({
        date: today,
        mood: selectedMood.label,
        moodScore: selectedMood.score,
        moodColor: selectedMood.color,
        content,
        mediaUrls,
        weather,
      });
      if (result.aiMessage) {
        setAiMessage(result.aiMessage);
      }
      setSaved(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isNegativeMood = selectedMood && ["Buồn", "Tức giận", "Mệt mỏi"].includes(selectedMood.label);
  const hasNegativeContent = content.toLowerCase().includes("mệt") || content.toLowerCase().includes("ốm") || content.toLowerCase().includes("buồn");

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">Hôm nay thế nào? 🌸</h1>
        <p className="text-gray-500 text-sm mt-1">
          {new Date().toLocaleDateString("vi-VN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Weather card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4">
        {weather ? (
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
              className="w-12 h-12"
            />
            <div>
              <p className="font-semibold text-blue-700">{weather.city}</p>
              <p className="text-sm text-blue-500">{weather.temp}°C • {weather.description}</p>
            </div>
          </div>
        ) : (
          <button
            onClick={handleGetWeather}
            disabled={loadingWeather}
            className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium transition-colors w-full justify-center py-2"
          >
            {loadingWeather ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <MapPin className="w-4 h-4" />
            )}
            {loadingWeather ? "Đang lấy thời tiết..." : "Lấy thời tiết hiện tại"}
          </button>
        )}
        {weatherError && (
          <p className="text-red-500 text-xs mt-2 text-center">{weatherError}</p>
        )}
      </div>

      {/* Mood Quiz */}
      <div>
        <h2 className="font-semibold text-gray-700 mb-3">Tâm trạng của bạn</h2>
        <div className="grid grid-cols-4 gap-2">
          {MOODS.map((mood) => {
            const isSelected = selectedMood?.label === mood.label;
            return (
              <motion.button
                key={mood.label}
                onClick={() => setSelectedMood(mood)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={isSelected ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? "border-transparent shadow-lg"
                    : "border-gray-100 hover:border-gray-200"
                }`}
                style={isSelected ? { backgroundColor: `${mood.color}20`, borderColor: mood.color } : {}}
              >
                <span className="text-2xl">{mood.emoji}</span>
                <span className="text-xs text-gray-600 font-medium leading-tight text-center">
                  {mood.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* AI Care Card */}
      <AnimatePresence>
        {(isNegativeMood || hasNegativeContent) && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative overflow-hidden bg-gradient-to-r from-purple-100 via-pink-50 to-indigo-100 rounded-2xl p-4 border border-purple-200"
          >
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-purple-300 rounded-full"
                  style={{ left: `${20 + i * 15}%`, top: `${20 + i * 10}%` }}
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
                  transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                />
              ))}
            </div>
            <div className="relative flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-purple-700 text-sm">Lời nhắn từ AI 💙</p>
                <p className="text-purple-600 text-sm mt-1">
                  {aiMessage || "Hôm nay có vẻ không dễ dàng, hãy nhớ chăm sóc bản thân nhé! Uống nước ấm và nghỉ ngơi thư giãn nhé 🌸"}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content textarea */}
      <div>
        <h2 className="font-semibold text-gray-700 mb-2">Nhật ký hôm nay</h2>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Hôm nay bạn đã trải qua những gì? Hãy viết ra đây... ✍️"
          className="w-full p-4 rounded-2xl border border-gray-200 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 outline-none resize-none text-gray-700 min-h-[150px] transition-all"
          style={{ fontFamily: "inherit" }}
        />
      </div>

      {/* Media upload */}
      <div>
        <h2 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
          <span>📸</span>
          Ảnh/Video
        </h2>
        <MediaUpload
          mediaUrls={mediaUrls}
          onUpload={(urls) => setMediaUrls((prev) => [...prev, ...urls])}
          onRemove={(url) => setMediaUrls((prev) => prev.filter((u) => u !== url))}
        />
      </div>

      {/* AI message after save */}
      <AnimatePresence>
        {saved && aiMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl border border-green-200"
          >
            <p className="text-green-700 font-semibold text-sm mb-1">💚 AI nhắn gửi đến bạn:</p>
            <p className="text-green-600 text-sm italic">{aiMessage}</p>
          </motion.div>
        )}
        {saved && !aiMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200 text-center"
          >
            <p className="text-green-700 font-medium">✅ Đã lưu nhật ký hôm nay!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Save button */}
      <motion.button
        onClick={handleSave}
        disabled={!selectedMood || !content.trim() || saving}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full py-4 rounded-2xl font-semibold text-white shadow-lg transition-all ${
          !selectedMood || !content.trim() || saving
            ? "bg-gray-300 cursor-not-allowed shadow-none"
            : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
        }`}
      >
        {saving ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Đang lưu...
          </span>
        ) : saved ? (
          "✅ Đã lưu! Cập nhật lại"
        ) : (
          "💾 Lưu nhật ký"
        )}
      </motion.button>
    </div>
  );
}

function MediaUpload({
  mediaUrls,
  onUpload,
  onRemove,
}: {
  mediaUrls: string[];
  onUpload: (urls: string[]) => void;
  onRemove: (url: string) => void;
}) {
  const blobUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      blobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleRemove = (url: string) => {
    if (blobUrlsRef.current.has(url)) {
      URL.revokeObjectURL(url);
      blobUrlsRef.current.delete(url);
    }
    onRemove(url);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const urls = Array.from(files).map((file) => {
      const url = URL.createObjectURL(file);
      blobUrlsRef.current.add(url);
      return url;
    });
    onUpload(urls);
  };

  return (
    <div className="space-y-3">
      <label className="flex items-center justify-center gap-2 p-3 rounded-2xl border-2 border-dashed border-gray-200 hover:border-indigo-300 cursor-pointer transition-colors text-gray-500 hover:text-indigo-500">
        <input
          type="file"
          accept="image/*,video/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
        <span>🖼️</span>
        <span className="text-sm">Thêm ảnh hoặc video</span>
      </label>

      {mediaUrls.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {mediaUrls.map((url, i) => (
            <div key={i} className="relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Media ${i + 1}`}
                className="w-full h-24 object-cover rounded-xl"
              />
              <button
                onClick={() => handleRemove(url)}
                className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
