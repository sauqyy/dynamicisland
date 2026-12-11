import { useLayoutEffect, useRef, useState } from 'react'
import { Music2, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { currentLineIndex } from '../lib/lyrics'
import { Bars } from './Equalizer'
import type { Track } from '../types'

/** Where the current lyric line sits in the lyrics window, as a share of its height from the top. */
const ANCHOR = 0.3

export function fmt(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function Art({ track, size }: { track: Track; size: number }) {
  return (
    <div
      className="art"
      style={{
        width: size,
        height: size,
        background: track.art
          ? `center / cover url(${track.art})`
          : `linear-gradient(135deg, hsl(${track.hue} 80% 62%), hsl(${track.hue + 60} 80% 45%))`,
      }}
    />
  )
}

interface Props {
  track: Track | null
  position: number
  /** seconds to run the lyrics ahead (negative = later) */
  lyricOffset?: number
  playing: boolean
  onToggle: () => void
  onSeek: (t: number) => void
  onSkip: (dir: -1 | 1) => void
  /** is the lyrics card on the desktop open, and a way to switch it */
  desktopLyrics?: boolean
  onDesktopLyrics?: (on: boolean) => void
}

/**
 * Synced lyrics, read like a page: the current line is large and bright a third of the way
 * down, the lines around it fade with distance, long lines wrap, and clicking a line seeks to it.
 */
function Lyrics({ track, idx, onSeek, lyricOffset }: { track: Track; idx: number; onSeek: (t: number) => void; lyricOffset: number }) {
  const box = useRef<HTMLDivElement>(null)
  const stack = useRef<HTMLDivElement>(null)
  const [shift, setShift] = useState(0)
  const lines = track.lyrics

  // lines wrap to different heights, so the offset comes from the line itself, not its index
  useLayoutEffect(() => {
    const place = () => {
      const b = box.current
      const s = stack.current
      if (!b || !s) return
      const line = s.children[Math.max(0, idx)] as HTMLElement | undefined
      if (!line) return
      const target = b.clientHeight * ANCHOR - (idx < 0 ? -line.offsetHeight : 0)
      setShift(Math.round(target - line.offsetTop))
    }
    place()
    const ro = new ResizeObserver(place)
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [idx, track.id, lines?.length])

  if (!lines) {
    return (
      <div className="ly" ref={box}>
        <div className="ly-none">{track.lyricsLoading ? 'Finding lyrics…' : 'No synced lyrics for this song'}</div>
      </div>
    )
  }
  return (
    <div className="ly" ref={box}>
      <div className="ly-stack" ref={stack} style={{ transform: `translateY(${shift}px)` }}>
        {lines.map((l, i) => {
          const away = Math.min(3, Math.abs(i - idx))
          return (
            <button
              key={i}
              className={`ly-line d${away} ${i === idx ? 'now' : ''} ${i < idx ? 'past' : ''}`}
              data-cuelume-select
              data-cuelume-emphasis="subtle"
              title="Play from this line"
              onClick={() => onSeek(Math.max(0, l.t - lyricOffset))}
            >
              {l.text || '♪'}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function MediaWidget({ track, position, lyricOffset = 0, playing, onToggle, onSeek, onSkip, desktopLyrics, onDesktopLyrics }: Props) {
  const barRef = useRef<HTMLDivElement>(null)
  const [seeking, setSeeking] = useState(false)

  if (!track) {
    // nothing is playing: the page keeps its shape, with faded placeholder text where a song would be
    return (
      <div className="np2 np2-empty" role="status" aria-label="Nothing playing. Start a song in Spotify or any media app." onClick={(e) => e.stopPropagation()}>
        <div className="np2-art">
          <div className="ph-art" aria-hidden>
            <Music2 size={34} strokeWidth={1.5} />
          </div>
        </div>
        <div className="np2-mid" aria-hidden>
          <div className="np2-meta">
            <b>Song title</b>
            <span>Artist</span>
          </div>
          <div className="np2-time">
            <span>0:00</span>
            <div className="np2-bar live">
              <i style={{ width: '0%' }} />
            </div>
            <span>-0:00</span>
          </div>
          <div className="np2-ctl">
            <span className="np2-skip">
              <SkipBack size={17} fill="currentColor" />
            </span>
            <span className="np2-play">
              <Play size={18} fill="currentColor" />
            </span>
            <span className="np2-skip">
              <SkipForward size={17} fill="currentColor" />
            </span>
            <span className="np2-hint">Start a song in Spotify or any media app</span>
          </div>
        </div>
        <div className="np2-side" aria-hidden>
          <div className="ph-lyrics">
            <span>Lyrics show up here</span>
            <span className="now">line by line</span>
            <span>as the song plays</span>
          </div>
        </div>
      </div>
    )
  }

  const idx = track.lyrics ? currentLineIndex(track.lyrics, position + lyricOffset) : -1
  const canSeek = track.duration > 0
  const progress = canSeek ? Math.min(100, (position / track.duration) * 100) : 0

  const seekFromEvent = (clientX: number) => {
    if (!canSeek) return
    const rect = barRef.current!.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    onSeek(ratio * track.duration)
  }

  return (
    <div className={`np2 ${playing ? '' : 'paused'}`} style={{ ['--h' as string]: track.hue } as React.CSSProperties} onClick={(e) => e.stopPropagation()}>
      <div className="np2-art">
        <Art track={track} size={148} />
        <span className="np2-eq">
          <Bars active={playing} hue={track.hue} />
        </span>
      </div>

      <div className="np2-mid">
        <div className="np2-meta">
          <b title={track.title}>{track.title}</b>
          <span>
            {track.artist}
            {track.album && <i>{track.album}</i>}
          </span>
        </div>
        <div className="np2-time">
          <span>{fmt(position)}</span>
          <div
            className={`np2-bar ${seeking ? 'seeking' : ''} ${canSeek ? '' : 'live'}`}
            ref={barRef}
            role="slider"
            aria-label="Position"
            aria-valuemin={0}
            aria-valuemax={Math.round(track.duration)}
            aria-valuenow={Math.round(position)}
            data-cuelume-select
            data-cuelume-emphasis="subtle"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              setSeeking(true)
              seekFromEvent(e.clientX)
            }}
            onPointerMove={(e) => e.buttons === 1 && seekFromEvent(e.clientX)}
            onPointerUp={() => setSeeking(false)}
            onPointerCancel={() => setSeeking(false)}
          >
            <i style={{ width: `${progress}%` }} />
            <u style={{ left: `${progress}%` }} />
          </div>
          <span>{canSeek ? `-${fmt(Math.max(0, track.duration - position))}` : 'Live'}</span>
        </div>
        <div className="np2-ctl">
          <button className="np2-skip" onClick={() => onSkip(-1)} aria-label="Previous" data-cuelume-tap data-cuelume-emphasis="subtle">
            <SkipBack size={17} fill="currentColor" aria-hidden />
          </button>
          <button className="np2-play" onClick={onToggle} aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing} data-cuelume-toggle>
            {playing ? <Pause size={18} fill="currentColor" aria-hidden /> : <Play size={18} fill="currentColor" aria-hidden />}
          </button>
          <button className="np2-skip" onClick={() => onSkip(1)} aria-label="Next" data-cuelume-tap data-cuelume-emphasis="subtle">
            <SkipForward size={17} fill="currentColor" aria-hidden />
          </button>
          {onDesktopLyrics ? (
            <button
              className={`chip np2-desk ${desktopLyrics ? 'on' : ''}`}
              aria-pressed={desktopLyrics}
              title="Show the lyrics on the desktop"
              data-cuelume-toggle
              onClick={() => onDesktopLyrics(!desktopLyrics)}
            >
              {desktopLyrics ? 'Hide lyrics on desktop' : 'Show lyrics on desktop'}
            </button>
          ) : (
            <span className="np2-hint">{track.lyrics ? 'Click a lyric line to jump to it' : ''}</span>
          )}
        </div>
      </div>

      <div className="np2-side">
        <Lyrics track={track} idx={idx} onSeek={onSeek} lyricOffset={lyricOffset} />
      </div>
    </div>
  )
}
