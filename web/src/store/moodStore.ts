import { create } from 'zustand'

import type { MoodKey } from '../types/ui'

const DEFAULT_MOODS: MoodKey[] = ['calm', 'energetic', 'reflective', 'clear']

const DEFAULT_MOOD_COLORS: Record<MoodKey, string> = {
  calm: '#5D8F79',
  energetic: '#C98228',
  reflective: '#A45E78',
  clear: '#7F7468',
}

type MoodStore = {
  moods: MoodKey[]
  moodColors: Record<MoodKey, string>
  getMoodColor: (mood: MoodKey) => string
  setMoodColor: (mood: MoodKey, color: string) => void
  addMood: (mood: MoodKey, color?: string) => void
  removeMood: (mood: MoodKey) => void
  resetDefaultMoodColors: () => void
  selectedMood: MoodKey
  setSelectedMood: (mood: MoodKey) => void
}

export const useMoodStore = create<MoodStore>((_set, get) => ({
  moods: DEFAULT_MOODS,
  moodColors: DEFAULT_MOOD_COLORS,
  getMoodColor: (mood) => get().moodColors[mood] ?? '#7F7468',
  setMoodColor: (mood, color) =>
    _set((state) => ({
      moodColors: {
        ...state.moodColors,
        [mood]: color,
      },
    })),
  addMood: (mood, color) =>
    _set((state) => {
      const normalized = mood.trim().toLowerCase()

      if (!normalized || state.moods.includes(normalized)) {
        return state
      }

      return {
        moods: [...state.moods, normalized],
        moodColors: {
          ...state.moodColors,
          [normalized]: color ?? '#7F7468',
        },
      }
    }),
  removeMood: (mood) =>
    _set((state) => {
      if (state.moods.length <= 1 || !state.moods.includes(mood)) {
        return state
      }

      const nextMoods = state.moods.filter((item) => item !== mood)
      const nextColors = { ...state.moodColors }
      delete nextColors[mood]

      return {
        moods: nextMoods,
        moodColors: nextColors,
        selectedMood: state.selectedMood === mood ? nextMoods[0] : state.selectedMood,
      }
    }),
  resetDefaultMoodColors: () =>
    _set({
      moods: DEFAULT_MOODS,
      moodColors: DEFAULT_MOOD_COLORS,
      selectedMood: 'calm',
    }),
  selectedMood: 'calm',
  setSelectedMood: (mood) => _set({ selectedMood: mood }),
}))
