import type { ReactElement } from 'react'
import {
  AlarmClock,
  Award,
  BatteryFull,
  BatteryLow,
  BookOpen,
  CalendarClock,
  Camera,
  CircleArrowUp,
  CircleCheck,
  ClipboardCheck,
  Coffee,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Hourglass,
  Keyboard,
  Megaphone,
  MessageCircle,
  Mic,
  Music2,
  PersonStanding,
  Phone,
  SkipBack,
  SkipForward,
  StickyNote,
  Sun,
  SunDim,
  Target,
  Timer,
  TriangleAlert,
  Users,
  Volume1,
  Volume2,
  VolumeX,
  Zap,
  type LucideIcon,
} from 'lucide-react'

/** Alerts are raised with an emoji; known ones are drawn as line icons, anything else shows the emoji. */
const BY_EMOJI: Record<string, LucideIcon> = {
  '⚡': Zap,
  '🔋': BatteryFull,
  '🪫': BatteryLow,
  '🔊': Volume2,
  '🔉': Volume1,
  '🔇': VolumeX,
  '🔆': Sun,
  '🔅': SunDim,
  '⏰': AlarmClock,
  '⏳': Hourglass,
  '🍅': Timer,
  '🎯': Target,
  '☕': Coffee,
  '👀': Eye,
  '🧘': PersonStanding,
  '🎓': GraduationCap,
  '📚': BookOpen,
  '⬆️': CircleArrowUp,
  '⬇️': Download,
  '⚠️': TriangleAlert,
  '💬': MessageCircle,
  '📋': ClipboardCheck,
  '📝': StickyNote,
  '📷': Camera,
  '🎙️': Mic,
  '📞': Phone,
  '🎵': Music2,
  '👥': Users,
  '🔠': Keyboard,
  '🔡': Keyboard,
  '🔢': Keyboard,
  '⏭': SkipForward,
  '⏮': SkipBack,
  '📅': CalendarClock,
  '📣': Megaphone,
  '📄': FileText,
  '✅': CircleCheck,
  '🏅': Award,
}

/** Colour of an alert by what it is about (status colours from tokens.css). */
const TONE: Record<string, string> = {
  '⚡': 'var(--charge)',
  '🪫': 'var(--warn)',
  '⚠️': 'var(--danger)',
  '⬆️': 'var(--info)',
  '⬇️': 'var(--info)',
  '📷': 'var(--warn)',
  '🎙️': 'var(--warn)',
  '📋': 'var(--charge)',
  '📞': 'var(--charge)',
  '⏰': 'var(--accent)',
  '⏳': 'var(--accent)',
  '🍅': 'var(--accent)',
  '🎯': 'var(--accent)',
  '☕': 'var(--accent)',
  '👀': 'var(--info)',
  '🧘': 'var(--charge)',
  '🎓': 'var(--accent)',
  '📚': 'var(--accent)',
  '📣': 'var(--info)',
  '📄': 'var(--info)',
  '✅': 'var(--charge)',
  '🏅': 'var(--accent)',
}

export const alertTone = (icon: string) => TONE[icon] ?? 'var(--text-1)'

/** Drawn-in-colour icons of our own, used where a stock line icon is too plain. Raised as `pomo:focus` and `pomo:break`. */
const CUSTOM: Record<string, (size: number) => ReactElement> = {
  // a flame: the focus session
  'pomo:focus': (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2.2c.7 3.2-1.7 4.9-3.4 7.1C7.1 11.2 6.3 13 6.3 15a5.7 5.7 0 0 0 11.4 0c0-2.4-1-4.1-2.3-5.6-.2 1.4-.9 2.3-1.9 2.7.5-3.2-.1-6.9-1.5-9.9z" fill="#f97316" />
      <path d="M12 21a3.2 3.2 0 0 1-3.2-3.2c0-1.7 1.3-2.7 2.1-4 .4 1 1 1.3 1.7 1.8.9.7 1.5 1.5 1.5 2.3A3.2 3.2 0 0 1 12 21z" fill="#fde047" />
    </svg>
  ),
  // a crescent moon with a star: the break
  'pomo:break': (size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" fill="#fde68a" />
      <path d="M17.5 2.8l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#fef9c3" />
    </svg>
  ),
}

/** A line of pill text whose leading 🍅 or ☕ is drawn as the custom focus or break icon. */
export function WithIcons({ text, size = 15 }: { text: string; size?: number }) {
  const lead = text.startsWith('🍅') ? 'pomo:focus' : text.startsWith('☕') ? 'pomo:break' : null
  if (!lead) return <>{text}</>
  return (
    <>
      <span className="inline-icon">{CUSTOM[lead](size)}</span>
      {[...text].slice(1).join('').trimStart()}
    </>
  )
}

export function AlertIcon({ icon, size = 15 }: { icon: string; size?: number }) {
  const custom = CUSTOM[icon]
  if (custom) return custom(size + 3)
  const Icon = BY_EMOJI[icon]
  if (!Icon) return <span className="al-emoji">{icon}</span>
  return <Icon size={size} strokeWidth={2} aria-hidden />
}
