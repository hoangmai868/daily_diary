import { create } from 'zustand'

import type { LanguageCode } from '../types/ui'

type LanguageStore = {
  language: LanguageCode
  setLanguage: (language: LanguageCode) => void
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: 'en',
  setLanguage: (language) => set({ language }),
}))
