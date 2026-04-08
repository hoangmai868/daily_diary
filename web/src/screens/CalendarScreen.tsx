import { useMemo } from 'react'

import { BottomTabs } from '../components/BottomTabs'
import { Card } from '../components/Card'
import { DayMoodCircle } from '../components/DayMoodCircle'
import { useT } from '../i18n/useT'
import { useMoodStore } from '../store/moodStore'
import type { TabKey } from '../types/ui'

type CalendarScreenProps = {
  onNavigate: (tab: TabKey) => void
}

export function CalendarScreen({ onNavigate }: CalendarScreenProps) {
  const t = useT()
  const moods = useMoodStore((state) => state.moods)
  const getMoodColor = useMoodStore((state) => state.getMoodColor)

  const featuredImages = [
    'https://picsum.photos/seed/diary-calm/80/80',
    'https://picsum.photos/seed/diary-energetic/80/80',
    'https://picsum.photos/seed/diary-reflective/80/80',
    'https://picsum.photos/seed/diary-clear/80/80',
  ]

  const calendar = useMemo(() => {
    const activeMoods = moods.length > 0 ? moods : ['calm']

    return Array.from({ length: 5 }).map((_, row) =>
      Array.from({ length: 7 }).map((__, col) => activeMoods[(row * 7 + col) % activeMoods.length]),
    )
  }, [moods])

  return (
    <>
      <div className="flex flex-col gap-5 p-5">
        <div className="space-y-2">
          <h1 className="text-[28px] font-bold leading-none tracking-tight text-[#1A1A1A]">{t.calendarTitle}</h1>
          <p className="text-sm font-medium text-[#6F6258]">{t.calendarMonth}</p>
        </div>

        <Card className="space-y-[14px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.35)]">
          <div className="flex justify-between text-[11px] font-semibold text-[#6F6258]">
            {t.weekdays.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="space-y-[10px]">
            {calendar.map((row, idx) => (
              <div key={idx} className="flex justify-between">
                {row.map((mood, col) => (
                  <DayMoodCircle
                    key={`${idx}-${col}`}
                    mood={mood}
                    imageSrc={featuredImages[(idx * 7 + col) % featuredImages.length]}
                    imageAlt={`day-${idx + 1}-${col + 1}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-[10px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.28)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">{t.moodPalette}</p>
          <div className="flex items-center justify-between">
            {moods.slice(0, 3).map((moodKey) => (
              <div key={moodKey} className="flex items-center gap-2">
                <DayMoodCircle
                  mood={moodKey}
                  color={getMoodColor(moodKey)}
                />
                <span className="text-xs font-medium text-[#4C433D]">
                  {t.moodsLabelMap[moodKey] ?? moodKey}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <button
          className="h-[52px] rounded-full bg-[#CC8962] text-sm font-semibold text-white transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
          onClick={() => onNavigate('entry')}
          type="button"
        >
          {t.openEntry}
        </button>
      </div>
      <BottomTabs active="home" onChange={onNavigate} />
    </>
  )
}
