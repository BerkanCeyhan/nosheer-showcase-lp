import React, { useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'

const ZOOM = 2.5
const clamp = (n) => Math.min(1, Math.max(0, n))
const round = 'grid place-items-center rounded-full bg-white text-text shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

function Lightbox({ slides, start, onClose }) {
  const dialog = useRef(null)
  const box = useRef(null)
  const frame = useRef(null)
  const point = useRef(null)
  const touchX = useRef(null)
  const [index, setIndex] = useState(start)
  const [zoomed, setZoomed] = useState(false)
  const { label, node, ratio = 1 } = slides[index]
  const many = slides.length > 1

  const go = (dir) => {
    setZoomed(false)
    setIndex((i) => (i + dir + slides.length) % slides.length)
  }

  // Scrolls so that the spot under the pointer stays under the pointer.
  const focusAt = ({ x, y }) => {
    const { clientWidth, clientHeight } = box.current
    const { offsetWidth, offsetHeight } = frame.current
    const part = (pos, view, size) => clamp((pos - (view - size / ZOOM) / 2) / (size / ZOOM))
    box.current.scrollLeft = part(x, clientWidth, offsetWidth) * offsetWidth - x
    box.current.scrollTop = part(y, clientHeight, offsetHeight) * offsetHeight - y
  }

  const toggle = (e) => {
    e.stopPropagation()
    // Keyboard clicks have no position: zoom to the middle.
    point.current = e.detail ? { x: e.clientX, y: e.clientY } : { x: box.current.clientWidth / 2, y: box.current.clientHeight / 2 }
    setZoomed(!zoomed)
  }

  // Layout effect: the dialog must close while still in the page, so focus returns to the image.
  useLayoutEffect(() => {
    const el = dialog.current
    const { overflow } = document.body.style
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = overflow
    }
  }, [])

  useLayoutEffect(() => {
    if (zoomed) focusAt(point.current)
  }, [zoomed])

  return (
    <dialog
      ref={dialog}
      aria-label="Bild in groß"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onKeyDown={(e) => {
        if (many && e.key === 'ArrowRight') go(1)
        if (many && e.key === 'ArrowLeft') go(-1)
      }}
    >
      <div
        ref={box}
        className="h-full w-full overflow-auto overscroll-contain"
        onClick={onClose}
        onPointerMove={(e) => { if (zoomed && e.pointerType === 'mouse') focusAt({ x: e.clientX, y: e.clientY }) }}
        onTouchStart={(e) => { touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null }}
        onTouchEnd={(e) => {
          if (touchX.current === null || zoomed || !many) return
          const dx = e.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        }}
      >
        <div className="grid min-h-full w-max min-w-full place-items-center">
          <div ref={frame} className="relative" style={{ width: `calc(min(100vw - 1.5rem, (100dvh - 9rem) * ${ratio}) * ${zoomed ? ZOOM : 1})` }}>
            {node}
            <button
              type="button"
              onClick={toggle}
              aria-pressed={zoomed}
              aria-label={`${label}. ${zoomed ? 'Verkleinern' : 'Heranzoomen'}`}
              className={`absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            />
          </div>
        </div>
      </div>
      <button type="button" onClick={onClose} aria-label="Schließen" className={`${round} absolute right-3 top-3 h-12 w-12`}>
        <X size={26} aria-hidden="true" />
      </button>
      {many && !zoomed && (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-5 text-lg font-semibold tabular-nums text-white">
          <button type="button" onClick={() => go(-1)} aria-label="Vorheriges Bild" className={`${round} h-12 w-12`}><ChevronLeft size={28} aria-hidden="true" /></button>
          {index + 1} / {slides.length}
          <button type="button" onClick={() => go(1)} aria-label="Nächstes Bild" className={`${round} h-12 w-12`}><ChevronRight size={28} aria-hidden="true" /></button>
        </div>
      )}
    </dialog>
  )
}

// Shows slides[index]. A click opens it full screen, a second click zooms in.
// A slide is { label, node, ratio }: node fills the width, ratio is width / height (default 1).
export default function ZoomFrame({ slides, index = 0, className = '', children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {slides[index].node}
      {children}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Vergrößern: ${slides[index].label}`}
        className="absolute inset-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
      >
        <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-text shadow">
          <ZoomIn size={22} aria-hidden="true" />
        </span>
      </button>
      {open && <Lightbox slides={slides} start={index} onClose={() => setOpen(false)} />}
    </div>
  )
}
