import { BottomTabs } from '../components/BottomTabs'
import { Card } from '../components/Card'
import { useT } from '../i18n/useT'
import { useMoodStore } from '../store/moodStore'
import type { TabKey } from '../types/ui'

type StatsScreenProps = {
  onNavigate: (tab: TabKey) => void
}

export function StatsScreen({ onNavigate }: StatsScreenProps) {
  const t = useT()
  const bars = [88, 60, 102, 74, 112, 64, 96]
  const moods = useMoodStore((state) => state.moods)
  const colorsByMood = useMoodStore((state) => state.moodColors)

  const fallbackMoods = ['calm']
  const moodSequence = Array.from({ length: 7 }).map(
    (_, i) => (moods[i % Math.max(moods.length, 1)] ?? fallbackMoods[0]) as string,
  )

  const colors = moodSequence.map((mood) => colorsByMood[mood])
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const bestMood = moods[0] ?? 'calm'
  const bestMoodColor = colorsByMood[bestMood] ?? '#7F7468'

  const breakdown = moodSequence.slice(0, 3).map((mood, idx) => ({
    label: t.moodsLabelMap[mood] ?? mood,
    value: ['42%', '28%', '30%'][idx],
    mood,
  }))

  return (
    <>
      <div className="flex flex-col gap-5 p-5">
        <div className="space-y-2">
          <h1 className="text-[28px] font-bold text-[#1A1A1A]">{t.statsTitle}</h1>
          <p className="text-sm font-medium text-[#6F6258]">{t.statsSub}</p>
        </div>

        <Card className="border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.32)]">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6F6258]">Entries</p>
              <p className="font-mono text-2xl font-bold text-[#1A1A1A]">31</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-xs font-medium text-[#6F6258]">Best mood</p>
              <p className="text-xl font-bold" style={{ color: bestMoodColor }}>
                {t.moodsLabelMap[bestMood] ?? bestMood}
              </p>
            </div>
          </div>
        </Card>

        <Card className="space-y-3 border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.25)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">Weekly mood intensity</p>
          <div className="flex h-40 items-end justify-between">
            {bars.map((h, i) => (
              <div key={i} className="flex h-[130px] w-9 flex-col items-center justify-end gap-2">
                <div
                  className="w-full rounded-t-lg"
                  style={{ height: `${h}px`, backgroundColor: colors[i] }}
                />
                <span className="font-mono text-[11px] font-semibold text-[#6F6258]">{days[i]}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-[10px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.2)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">{t.moodBreakdown}</p>
          {breakdown.map(({ label, value, mood }) => (
            <div key={label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: colorsByMood[mood] }}
                />
                <span className="text-[13px] font-medium text-[#4C433D]">{label}</span>
              </div>
              <span className="font-mono text-[13px] font-semibold" style={{ color: colorsByMood[mood] }}>
                {value}
              </span>
            </div>
          ))}
        </Card>
      </div>
      <BottomTabs active="stats" onChange={onNavigate} />
    </>
  )
}
