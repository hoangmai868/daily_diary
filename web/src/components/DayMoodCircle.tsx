import { useMoodStore } from '../store/moodStore'
import type { MoodKey } from '../types/ui'

type DayMoodCircleProps = {
  mood: MoodKey
  color?: string
  imageSrc?: string
  imageAlt?: string
}

export function DayMoodCircle({ mood, color, imageSrc, imageAlt }: DayMoodCircleProps) {
  const getMoodColor = useMoodStore((state) => state.getMoodColor)
  const finalColor = color ?? getMoodColor(mood)

  if (imageSrc) {
    return (
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.55)] transition-[border-color,transform] duration-300 ease-out"
        style={{ borderColor: finalColor }}
        aria-label={`mood-${mood}`}
      >
        <img
          alt={imageAlt ?? `highlight-${mood}`}
          className="h-[32px] w-[32px] rounded-full object-cover"
          src={imageSrc}
        />
      </div>
    )
  }

  return (
    <div
      className="h-10 w-10 rounded-full transition-[background-color,transform] duration-300 ease-out"
      style={{ backgroundColor: finalColor }}
      aria-label={`mood-${mood}`}
    />
  )
}
