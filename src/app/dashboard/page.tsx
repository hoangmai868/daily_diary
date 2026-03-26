import { cookies } from "next/headers";

import EntryForm from "@/components/EntryForm";
import MoodHeatmap from "@/components/MoodHeatmap";
import { getSessionCookieName, readSessionToken } from "@/lib/auth/session";
import { getEntriesForHeatmap } from "@/lib/entries/queries";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  const session = token ? await readSessionToken(token) : null;
  const entries = session ? await getEntriesForHeatmap(session.userId) : [];
  const heatmapEntries = entries.map((entry) => ({
    id: entry.id,
    moodColor: entry.moodColor,
    weather: entry.weather,
    summary: entry.summary,
    createdAt: entry.createdAt.toISOString(),
  }));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-12">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-sm text-slate-300">Tổng quan cảm xúc 365 ngày gần nhất.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <MoodHeatmap entries={heatmapEntries} />
          <EntryForm />
        </div>
      </div>
    </main>
  );
}
