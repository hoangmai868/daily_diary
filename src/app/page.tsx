import { getDiaryEntries } from "@/app/actions/diary";
import MoodTrackerZoom from "@/components/MoodTrackerZoom";
import DailyCheckIn from "@/components/DailyCheckIn";

export const dynamic = "force-dynamic";

export default async function Home() {
  const entries = await getDiaryEntries();

  const serializedEntries = entries.map((e) => ({
    ...e,
    id: e.id,
    date: e.date.toISOString(),
    weather: e.weather as { temp: number; description: string; icon: string; city: string } | null,
    aiMessage: e.aiMessage ?? null,
  }));

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center py-8 px-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            🌸 Daily Diary
          </h1>
          <p className="text-gray-500 mt-2 text-sm">Ghi lại cảm xúc, trân trọng từng ngày</p>
        </header>

        {/* Mood Tracker Zoom */}
        <section className="px-4 pb-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-white/50 p-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-4 text-center">📊 Biểu đồ tâm trạng</h2>
            <MoodTrackerZoom entries={serializedEntries} />
          </div>
        </section>

        {/* Daily Check-in */}
        <section className="px-4 pb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-white/50">
            <DailyCheckIn />
          </div>
        </section>
      </div>
    </main>
  );
}
