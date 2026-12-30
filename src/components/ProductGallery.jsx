import React, { useEffect, useState } from 'react'
import { asset, image } from '../lib/shop'
import ZoomFrame from './ZoomFrame'

// Packs always show their standard photo, whatever colours are chosen.
// The exact selection is visible in the buy box.
export default function ProductGallery({ cuts, colors }) {
  const count = colors.length
  const cut = cuts.every((c) => c === cuts[0]) ? cuts[0] : 'Tanga'
  const main = count === 1 ? image(cut, colors[0]) : asset(`uw/bundle-${cut.toLowerCase()}-${count}.webp`)
  const single = count === 1 && colors[0] === 'Schwarz' ? 'Beige' : 'Schwarz'
  const slides = [
    [main, count === 1 ? `${cut} in ${colors[0]}` : `${count} × ${cut} in Schwarz und Beige`],
    [image(cut, single), `${cut} in ${single}`],
    [asset(`uw/model-${cut.toLowerCase()}-schwarz.webp`), `Frau trägt den ${cut} in Schwarz`], // real shop photos
    [asset('uw/einlage-echt.webp'), 'Innenseite mit Einlage'],
  ]
  const frames = slides.map(([src, label]) => ({
    label,
    node: <img src={src} alt={label} className="aspect-square w-full object-cover" />,
  }))
  const [index, setIndex] = useState(0)
  useEffect(() => setIndex(0), [main])
  return (
    <div>
      <ZoomFrame slides={frames} index={index} className="rounded-[2rem] bg-[#EADFD3]">
        {index === 0 && count > 1 && (
          <span className="absolute right-[3%] top-[3%] grid aspect-square w-[17%] place-content-center rounded-full bg-accent text-center font-heading text-[13px] font-semibold leading-tight text-white md:text-base" aria-hidden="true">
            <span className="text-xl font-bold leading-none md:text-3xl">{count}</span>Stück
          </span>
        )}
      </ZoomFrame>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {slides.map(([src, label], i) => (
          <button
            key={i}
            type="button"
            aria-label={label}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`overflow-hidden rounded-xl border-2 ${i === index ? 'border-accent' : 'border-transparent'}`}
          >
            <img src={src} alt="" className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
