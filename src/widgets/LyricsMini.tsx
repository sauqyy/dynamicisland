import { useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useHoverAway } from '../lib/useHoverAway'

/** What the desktop lyrics show: the lines around the current one, or a short note when there are none. */
export interface LyricsMiniState {
  /** up to five lines; `o` is the distance from the line being sung (0 = now, negative = already sung) */
  rows: { i: number; o: number; text: string }[]
  /** shown instead of the lines when there are none, e.g. "Nothing playing" */
  note: string
  title: string
  artist: string
  hue: number
  playing: boolean
}

export const EMPTY_LYRICS: LyricsMiniState = { rows: [], note: 'Nothing playing', title: '', artist: '', hue: 160, playing: false }

/** The five lines around the current one (two before, two after), blank lines shown as a note. */
export function lyricRows(lines: { text: string }[], idx: number): LyricsMiniState['rows'] {
  const rows: LyricsMiniState['rows'] = []
  for (let o = -2; o <= 2; o++) {
    const i = idx + o
    if (i >= 0 && i < lines.length) rows.push({ i, o, text: lines[i].text || '♪' })
  }
  return rows
}

/** the strip at the top (the title and the close button) that stays when the pointer is over the card */
const HANDLE = 30

/**
 * A small card of synced lyrics for the desktop: the current line large and bright, the others fading away.
 * Move the pointer onto the lyrics and the card steps aside (see useHoverAway).
 */
export function LyricsMini({ state, onClose }: { state: LyricsMiniState; onClose?: () => void }) {
  const { rows, note, title, artist, hue, playing } = state
  const ref = useRef<HTMLDivElement>(null)
  const away = useHoverAway(ref, HANDLE)
  return (
    <div ref={ref} className={`dl ${away ? 'away' : ''}`} style={{ ['--dl-hue' as string]: hue }}>
      <div className="dl-top" data-tauri-drag-region>
        <span className="dl-title" data-tauri-drag-region>
          <i className={playing ? 'on' : ''} />
          {title ? `${title}${artist ? ` · ${artist}` : ''}` : 'Lyrics'}
        </span>
        {onClose && (
          <button className="dl-close" aria-label="Hide desktop lyrics" title="Hide" onClick={onClose}>
            <X size={13} strokeWidth={2.4} aria-hidden />
          </button>
        )}
      </div>
      <div className="dl-lines" data-tauri-drag-region>
        {rows.length ? (
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((r) => (
              <motion.div
                key={r.i}
                layout="position"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: r.o === 0 ? 1 : Math.abs(r.o) === 1 ? 0.5 : 0.24, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`dl-line ${r.o === 0 ? 'now' : ''}`}
                data-tauri-drag-region
              >
                {r.text}
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="dl-note" data-tauri-drag-region>{note}</div>
        )}
      </div>
    </div>
  )
}
