import { useEffect, useMemo, useState } from 'react'
import { emit, listen } from '@tauri-apps/api/event'
import { EMPTY_LYRICS, LyricsMini, lyricRows, type LyricsMiniState } from './widgets/LyricsMini'
import { currentLineIndex } from './lib/lyrics'
import { IS_TAURI, useMedia } from './lib/useMedia'

/**
 * The lyrics on the desktop, in a small window of their own. In the app the island sends what to show
 * ("lyrics-state"); in the browser demo there is no island next door, so it plays its own demo track.
 */
export function LyricsWindow() {
  const [state, setState] = useState<LyricsMiniState>(EMPTY_LYRICS)
  useEffect(() => {
    document.title = 'Astra Isle Lyrics'
    // a see-through window: the page behind the card must be clear
    document.documentElement.style.background = 'transparent'
    document.body.style.background = 'transparent'
  }, [])

  useEffect(() => {
    if (!IS_TAURI) return
    const off = listen<LyricsMiniState>('lyrics-state', (e) => setState(e.payload))
    // the island may have sent its last update before this window existed
    void emit('lyrics-ready')
    return () => void off.then((f) => f())
  }, [])

  const close = () => {
    if (!IS_TAURI) return
    // tell the island, which turns the setting off and closes this window
    void emit('lyrics-closed')
  }

  if (!IS_TAURI) {
    // the browser has no desktop to float over, so the card sits at its real size on a stand-in wallpaper
    return (
      <div className="dl-stage">
        <div className="dl-window fixed">
          <DemoLyrics />
        </div>
      </div>
    )
  }
  return (
    <div className="dl-window">
      <LyricsMini state={state} onClose={close} />
    </div>
  )
}

/** The browser demo: the demo track's lyrics, following its own clock. */
function DemoLyrics() {
  const { track, playing, position } = useMedia()
  const state = useMemo<LyricsMiniState>(() => {
    if (!track) return EMPTY_LYRICS
    const idx = track.lyrics ? currentLineIndex(track.lyrics, position) : -1
    return {
      rows: track.lyrics ? lyricRows(track.lyrics, idx) : [],
      note: track.lyricsLoading ? 'Finding lyrics…' : 'No synced lyrics for this song',
      title: track.title,
      artist: track.artist,
      hue: track.hue,
      playing,
    }
  }, [track, playing, position])
  return <LyricsMini state={state} />
}
