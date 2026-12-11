import { IS_TAURI } from './useMedia'

const LABEL = 'lyrics'

/** Opens the lyrics card on the desktop (a small see-through window, always on top, that you can drag anywhere). */
export async function openLyricsWindow() {
  if (!IS_TAURI) return
  const { WebviewWindow } = await import('@tauri-apps/api/webviewWindow')
  if (await WebviewWindow.getByLabel(LABEL)) return
  const W = 400
  const H = 250
  // starts low on the screen the island is on, near the middle, where a lyric card is out of the way but easy to see
  let pos: { x?: number; y?: number; center?: boolean } = { center: true }
  try {
    const { currentMonitor } = await import('@tauri-apps/api/window')
    const mon = await currentMonitor()
    if (mon) {
      const k = mon.scaleFactor
      pos = {
        x: Math.round(mon.position.x / k + (mon.size.width / k - W) / 2),
        y: Math.round(mon.position.y / k + mon.size.height / k - H - 120),
      }
    }
  } catch {
    /* fall back to the system's own centring */
  }
  const win = new WebviewWindow(LABEL, {
    url: 'index.html#lyrics',
    title: 'Astra Isle Lyrics',
    width: W,
    height: H,
    ...pos,
    resizable: false,
    decorations: false,
    transparent: true,
    shadow: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    maximizable: false,
    minimizable: false,
    focus: false,
  })
  win.once('tauri://error', (e) => console.error('lyrics window', e))
}

export async function closeLyricsWindow() {
  if (!IS_TAURI) return
  const { WebviewWindow } = await import('@tauri-apps/api/webviewWindow')
  const w = await WebviewWindow.getByLabel(LABEL)
  await w?.close().catch(() => {})
}
