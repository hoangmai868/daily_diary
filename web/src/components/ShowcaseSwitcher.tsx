import type { TabKey } from '../types/ui'

type ShowcaseSwitcherProps = {
  active: TabKey
  onChange: (tab: TabKey) => void
}

export function ShowcaseSwitcher({ active, onChange }: ShowcaseSwitcherProps) {
  return (
    <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 rounded-full bg-white/70 p-2 backdrop-blur">
      {(['home', 'moods', 'stats', 'settings', 'login'] as TabKey[]).map((tab) => (
        <button
          key={tab}
          className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wide ${
            active === tab ? 'bg-[#CC8962] text-white' : 'text-[#6F6258]'
          }`}
          onClick={() => onChange(tab)}
          type="button"
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
