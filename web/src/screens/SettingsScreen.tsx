import { BottomTabs } from '../components/BottomTabs'
import { Card } from '../components/Card'
import { useT } from '../i18n/useT'
import { useLanguageStore } from '../store/languageStore'
import { useMoodStore } from '../store/moodStore'
import type { LanguageCode, MoodKey, TabKey } from '../types/ui'
import { useState } from 'react'

type SettingsScreenProps = {
  onNavigate: (tab: TabKey) => void
}

export function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  const t = useT()
  const language = useLanguageStore((state) => state.language)
  const setLanguage = useLanguageStore((state) => state.setLanguage)

  const moods = useMoodStore((state) => state.moods)
  const moodColors = useMoodStore((state) => state.moodColors)
  const setMoodColor = useMoodStore((state) => state.setMoodColor)
  const addMood = useMoodStore((state) => state.addMood)
  const removeMood = useMoodStore((state) => state.removeMood)
  const resetDefaultMoodColors = useMoodStore((state) => state.resetDefaultMoodColors)

  const [showAddMoodModal, setShowAddMoodModal] = useState(false)
  const [newMood, setNewMood] = useState('')
  const [newMoodColor, setNewMoodColor] = useState('#7F7468')
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  const moodLabels: { key: MoodKey; label: string }[] = moods.map((mood) => ({
    key: mood,
    label: t.moodsLabelMap[mood] ?? mood,
  }))

  const languages: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'ja', label: '日本語' },
  ]

  return (
    <>
      <div className="flex flex-col gap-4 p-5">
        <div className="relative overflow-hidden rounded-[22px] border border-white/35 bg-[#D6C8BB] px-4 py-4 shadow-[0_18px_36px_-22px_rgba(48,37,28,0.4)]">
          <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-[#CC8962]/20 blur-2xl" />
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#6F6258]">PROFILE CONTROL</p>
          <h1 className="mt-1 text-[28px] font-bold leading-none tracking-tight text-[#1A1A1A]">{t.settingsTitle}</h1>
          <p className="mt-1 text-sm font-medium text-[#6F6258]">{t.settingsSub}</p>
        </div>

        <Card className="space-y-3 border border-white/30 bg-[#D6C8BB] shadow-[0_14px_30px_-20px_rgba(48,37,28,0.35)]">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#6F6258]">ACCOUNT</p>
          <div className="flex items-center justify-between rounded-2xl border border-white/35 bg-[#F7EFE7]/70 px-3 py-3">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-full border-2 border-white/70 bg-[#E4C3CC]" />
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A]">Linh Tran</p>
                <p className="text-xs font-medium text-[#6F6258]">linh@dailydiary.app</p>
              </div>
            </div>
            <button
              className="rounded-full bg-[#CC8962] px-3 py-2 text-xs font-semibold text-white transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
              type="button"
            >
              Edit
            </button>
          </div>
        </Card>

        <Card className="space-y-3 border border-white/30 bg-[#D6C8BB] shadow-[0_14px_30px_-20px_rgba(48,37,28,0.28)]">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#6F6258]">{t.languageTitle.toUpperCase()}</p>
          <div className="grid grid-cols-3 gap-2">
            {languages.map(({ code, label }) => (
              <button
                key={code}
                className={`rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-all duration-200 active:translate-y-[1px] ${
                  language === code
                    ? 'border-[#CC8962] bg-[#CC8962] text-white shadow-[0_8px_18px_-12px_rgba(204,137,98,0.75)]'
                    : 'border-[#C5BEB6] bg-[#F7EFE7] text-[#4C433D]'
                }`}
                onClick={() => setLanguage(code)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </Card>

        <Card className="space-y-2 border border-white/30 bg-[#D6C8BB] shadow-[0_14px_30px_-20px_rgba(48,37,28,0.22)]">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#6F6258]">{t.preferencesTitle.toUpperCase()}</p>
          <div className="divide-y divide-[#C5BEB6]/60 rounded-xl border border-white/35 bg-[#F7EFE7]">
            <div className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[13px] font-medium text-[#4C433D]">Notifications</span>
              <button
                aria-label="toggle-notifications"
                className={`relative h-6 w-11 rounded-full transition-all duration-200 ${
                  notificationsEnabled ? 'bg-[#CC8962]' : 'bg-[#C5BEB6]'
                }`}
                onClick={() => setNotificationsEnabled((prev) => !prev)}
                type="button"
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
                    notificationsEnabled ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[13px] font-medium text-[#4C433D]">Data export</span>
              <span className="text-xs font-semibold text-[#CC8962]">Weekly</span>
            </div>
          </div>
        </Card>

        <Card className="space-y-3 border border-white/30 bg-[#D6C8BB] shadow-[0_14px_30px_-20px_rgba(48,37,28,0.22)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#6F6258]">{t.moodColorsTitle.toUpperCase()}</p>
            <button
              className="rounded-full border border-[#C5BEB6] bg-[#F7EFE7] px-3 py-1 text-[11px] font-semibold text-[#6F6258] transition-all duration-200 hover:bg-white active:translate-y-[1px]"
              onClick={resetDefaultMoodColors}
              type="button"
            >
              {t.resetDefault}
            </button>
          </div>

          <button
            className="h-10 w-full rounded-xl border border-[#C5BEB6] bg-[#F7EFE7] text-xs font-semibold text-[#4C433D] transition-all duration-200 hover:bg-white active:translate-y-[1px]"
            onClick={() => setShowAddMoodModal(true)}
            type="button"
          >
            {t.addMoodButton}
          </button>

          <div className="space-y-2">
            {moodLabels.map(({ key, label }) => (
              <div
                key={key}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-xl border border-white/35 bg-[#F7EFE7] px-3 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: moodColors[key] }} />
                  <span className="truncate text-[13px] font-medium text-[#4C433D]">{label}</span>
                </div>

                <input
                  aria-label={`color-${key}`}
                  className="h-8 w-10 cursor-pointer rounded border border-[#C5BEB6] bg-transparent"
                  onChange={(event) => setMoodColor(key, event.target.value)}
                  type="color"
                  value={moodColors[key]}
                />

                <button
                  className="rounded-md px-2 py-1 text-[11px] font-semibold text-[#6F6258] transition-all duration-200 hover:bg-white active:translate-y-[1px]"
                  onClick={() => removeMood(key)}
                  type="button"
                >
                  {t.removeMood}
                </button>
              </div>
            ))}
          </div>
        </Card>

        <button
          className="h-[50px] rounded-full bg-[#CC8962] text-sm font-semibold text-white transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
          type="button"
        >
          Log Out
        </button>
      </div>

      {showAddMoodModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/35 p-5 backdrop-blur-[2px]">
          <div className="w-full max-w-sm rounded-2xl border border-white/35 bg-[#F7EFE7] p-4 shadow-[0_22px_42px_-24px_rgba(48,37,28,0.45)]">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#6F6258]">{t.moodColorsTitle.toUpperCase()}</p>
            <h2 className="mt-1 text-lg font-bold text-[#1A1A1A]">{t.addMoodButton}</h2>

            <div className="mt-4 space-y-2">
              <label className="text-xs font-semibold text-[#6F6258]">Name</label>
              <input
                className="h-10 w-full rounded-lg border border-[#C5BEB6] bg-white px-3 text-sm text-[#4C433D] outline-none focus:border-[#CC8962]"
                onChange={(event) => setNewMood(event.target.value)}
                placeholder={t.addMoodPlaceholder}
                value={newMood}
              />
            </div>

            <div className="mt-3 space-y-2">
              <label className="text-xs font-semibold text-[#6F6258]">Color</label>
              <div className="flex items-center justify-between rounded-lg border border-[#C5BEB6] bg-white px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: newMoodColor }} />
                  <span className="text-xs font-semibold text-[#6F6258]">{newMoodColor}</span>
                </div>
                <input
                  aria-label="new-mood-color"
                  className="h-8 w-10 cursor-pointer rounded border border-[#C5BEB6] bg-transparent"
                  onChange={(event) => setNewMoodColor(event.target.value)}
                  type="color"
                  value={newMoodColor}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                className="h-10 rounded-lg border border-[#C5BEB6] text-xs font-semibold text-[#6F6258] transition-all duration-200 hover:bg-white active:translate-y-[1px]"
                onClick={() => {
                  setShowAddMoodModal(false)
                  setNewMood('')
                  setNewMoodColor('#7F7468')
                }}
                type="button"
              >
                Cancel
              </button>
              <button
                className="h-10 rounded-lg bg-[#CC8962] text-xs font-semibold text-white transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
                onClick={() => {
                  addMood(newMood, newMoodColor)
                  setShowAddMoodModal(false)
                  setNewMood('')
                  setNewMoodColor('#7F7468')
                }}
                type="button"
              >
                {t.addMoodButton}
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomTabs active="settings" onChange={onNavigate} />
    </>
  )
}
