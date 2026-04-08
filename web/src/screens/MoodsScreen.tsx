import { BottomTabs } from '../components/BottomTabs'
import { Card } from '../components/Card'
import { DayMoodCircle } from '../components/DayMoodCircle'
import { useT } from '../i18n/useT'
import { useMoodStore } from '../store/moodStore'
import type { TabKey } from '../types/ui'

type MoodsScreenProps = {
  onNavigate: (tab: TabKey) => void
}

export function MoodsScreen({ onNavigate }: MoodsScreenProps) {
  const t = useT()
  const selectedMood = useMoodStore((state) => state.selectedMood)
  const moods = useMoodStore((state) => state.moods)
  const selectedColor = useMoodStore((state) => state.getMoodColor(state.selectedMood))

  return (
    <>
      <div className="flex flex-col gap-5 p-5">
        <div className="space-y-2">
          <h1 className="text-[28px] font-bold text-[#1A1A1A]">{t.tabs.moods}</h1>
          <p className="text-sm font-medium text-[#6F6258]">{t.statsSub}</p>
        </div>

        <Card className="space-y-[14px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.35)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">{t.moodPalette}</p>
          <div className="flex items-center justify-between">
            <div className="transition-all duration-300 ease-out">
              <DayMoodCircle mood={selectedMood} color={selectedColor} />
            </div>
            <p className="text-lg font-semibold text-[#4C433D] transition-all duration-300 ease-out">
              {t.moodsLabelMap[selectedMood] ?? selectedMood}
            </p>
          </div>
        </Card>

        <Card className="border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.28)]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#1A1A1A]">Current streak</p>
            <p className="text-xl font-bold text-[#CC8962]">12 days</p>
          </div>
        </Card>

        <Card className="space-y-3 border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.22)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">{t.moodBreakdown}</p>
          {moods.slice(0, 3).map((moodKey, idx) => (
            <div key={moodKey} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: useMoodStore.getState().getMoodColor(moodKey) }}
                />
                <span className="text-[13px] font-medium text-[#4C433D]">
                  {t.moodsLabelMap[moodKey] ?? moodKey}
                </span>
              </div>
              <span className="text-xs font-medium text-[#6F6258]">Apr {7 - idx}</span>
            </div>
          ))}
        </Card>

        <Card className="space-y-[10px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.2)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">{t.openEntry}</p>
          <div className="flex justify-between">
            {Array.from({ length: 5 }).map((_, i) => {
              const moodKey = moods[i % Math.max(moods.length, 1)] ?? 'calm'
              return <DayMoodCircle key={i} mood={moodKey} />
            })}
          </div>
        </Card>
      </div>
      <BottomTabs active="moods" onChange={onNavigate} />
    </>
  )
}
