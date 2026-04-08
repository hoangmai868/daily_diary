import type { TabKey } from '../types/ui'
import { useT } from '../i18n/useT'

type BottomTabsProps = {
  active: Exclude<TabKey, 'login'>
  onChange: (tab: Exclude<TabKey, 'login'>) => void
}

export function BottomTabs({ active, onChange }: BottomTabsProps) {
  const t = useT()

  const tabs: { key: Exclude<TabKey, 'login'>; label: string }[] = [
    { key: 'home', label: t.tabs.home },
    { key: 'moods', label: t.tabs.moods },
    { key: 'stats', label: t.tabs.stats },
    { key: 'settings', label: t.tabs.settings },
  ]

  return (
    <div className="px-[21px] pb-[21px] pt-3">
      <div className="h-[62px] rounded-[36px] border border-[#C5BEB6] bg-[#F7EFE7] p-1">
        <div className="grid h-full grid-cols-4 gap-1">
          {tabs.map((tab) => {
            const isActive = tab.key === active
            return (
              <button
                key={tab.key}
                className={`flex h-full flex-col items-center justify-center gap-1 rounded-[26px] text-[10px] font-semibold tracking-[0.5px] ${
                  isActive ? 'bg-[#CC8962] text-white' : 'text-[#6F6258]'
                }`}
                onClick={() => onChange(tab.key)}
                type="button"
              >
                <span
                  className={`h-[18px] w-[18px] rounded-full ${
                    isActive ? 'bg-white' : 'bg-[#6B6B6B]'
                  }`}
                />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
