import { Card } from '../components/Card'
import { useT } from '../i18n/useT'
import { useMoodStore } from '../store/moodStore'
import type { TabKey } from '../types/ui'

type EntryDetailScreenProps = {
  onNavigate: (tab: TabKey) => void
}

export function EntryDetailScreen({ onNavigate }: EntryDetailScreenProps) {
  const t = useT()
  const setSelectedMood = useMoodStore((state) => state.setSelectedMood)
  const selectedMood = useMoodStore((state) => state.selectedMood)
  const moods = useMoodStore((state) => state.moods)

  return (
    <>
      <div className="flex flex-col gap-5 p-5">
        <div className="flex items-center justify-between">
          <button
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#D6C8BB] text-base font-semibold text-[#1A1A1A] transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
            onClick={() => onNavigate('home')}
            type="button"
          >
            &lt;
          </button>
          <h1 className="text-[28px] font-bold text-[#1A1A1A]">Entry Detail</h1>
          <div className="h-[34px] w-[34px]" />
        </div>

        <Card className="space-y-2 border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.35)]">
          <p className="text-sm font-semibold text-[#4C433D]">Wednesday · April 8</p>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#1A1A1A]">Weather</p>
            <div className="flex gap-[10px]">
              <span className="h-[18px] w-[18px] rounded-full bg-[#EFCB9B]" />
              <span className="h-[18px] w-[18px] rounded-full bg-[#E2DCCF]" />
              <span className="h-[18px] w-[18px] rounded-full bg-[#C8D8C2]" />
            </div>
          </div>
        </Card>

        <Card className="space-y-3 border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.3)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">Mood</p>
          <div className="flex justify-between">
            {moods.map((m) => (
              <button
                key={m}
                className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-full transition-all duration-300 ease-out active:scale-[0.98]"
                data-selected={selectedMood === m}
                onClick={() => setSelectedMood(m)}
                style={{ backgroundColor: useMoodStore.getState().getMoodColor(m) }}
                type="button"
              >
                <span className="h-4 w-4 rounded-full bg-white" />
                <span className="text-[10px] font-semibold tracking-[0.5px] text-[#4C433D]">
                  {(t.moodsLabelMap[m] ?? m).slice(0, 6).toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </Card>

        <Card className="flex h-[250px] flex-col gap-3 border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.25)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">Memory Image</p>
          <div className="flex h-full flex-col items-center justify-center rounded-xl border border-[#CC8962] bg-[#F7EFE7]">
            <span className="mb-2 h-[30px] w-[42px] rounded-md bg-[#E2DCCF]" />
            <p className="text-xs font-medium text-[#6F6258]">Large photo placeholder</p>
          </div>
        </Card>

        <Card className="space-y-2 border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.22)]">
          <p className="text-sm font-semibold text-[#1A1A1A]">Notes</p>
          <p className="text-[13px] font-medium leading-[1.4] text-[#4C433D]">
            Breathing felt easier after sunset walk. Light breeze, warm tea, and a calm evening routine.
          </p>
        </Card>

        <button
          className="h-[52px] rounded-full bg-[#CC8962] text-sm font-semibold text-white transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
          onClick={() => onNavigate('moods')}
          type="button"
        >
          Save Entry
        </button>
      </div>
    </>
  )
}
