import { useEffect, useState, type RefObject } from 'react'
import { IS_TAURI } from './useMedia'

/** how often the pointer is looked at (ms) */
const EVERY = 80

/**
 * Is the pointer over the element (below its top `keep` pixels)? Used to get the desktop lyrics out of the way:
 * while true, the card fades out and clicks fall through to whatever is behind it. The top strip stays put,
 * so there is always somewhere to drag it by and close it from.
 *
 * In the app a click-through window gets no mouse events at all, so the pointer's place on screen is asked for instead.
 */
export function useHoverAway(ref: RefObject<HTMLElement | null>, keep: number) {
  const [away, setAway] = useState(false)

  useEffect(() => {
    const over = (x: number, y: number) => {
      const r = ref.current?.getBoundingClientRect()
      return !!r && x >= r.left && x <= r.right && y >= r.top + keep && y <= r.bottom
    }
    if (!IS_TAURI) {
      const move = (e: MouseEvent) => setAway(over(e.clientX, e.clientY))
      window.addEventListener('mousemove', move)
      return () => window.removeEventListener('mousemove', move)
    }

    let stopped = false
    let cleanup = () => {}
    void (async () => {
      const { cursorPosition, getCurrentWindow } = await import('@tauri-apps/api/window')
      const win = getCurrentWindow()
      let at = await win.outerPosition()
      let scale = await win.scaleFactor()
      const unmove = await win.onMoved(async (e) => {
        at = e.payload
        scale = await win.scaleFactor()
      })
      let through = false
      const look = async () => {
        const c = await cursorPosition().catch(() => null)
        if (!c || stopped) return
        const next = over((c.x - at.x) / scale, (c.y - at.y) / scale)
        if (next === through) return
        through = next
        setAway(next)
        await win.setIgnoreCursorEvents(next).catch(() => {})
      }
      const id = setInterval(() => void look(), EVERY)
      cleanup = () => {
        clearInterval(id)
        unmove()
      }
      if (stopped) cleanup()
    })()
    return () => {
      stopped = true
      cleanup()
    }
  }, [ref, keep])

  return away
}
