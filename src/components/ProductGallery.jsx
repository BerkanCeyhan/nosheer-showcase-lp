import React, { useEffect, useState } from 'react'
import { asset, image } from '../lib/shop'

// Shows exactly the pieces that are in the current selection.
function Selection({ cut, colors }) {
  const width = { 1: '100%', 3: '48%', 5: '31.5%' }[colors.length]
  return (
    <div className="flex aspect-square flex-wrap content-center justify-center gap-[1.5%] bg-surface" role="img" aria-label={`${colors.length} × ${cut}: ${colors.join(', ')}`}>
      {colors.map((color, i) => (
        <img key={i} src={image(cut, color)} alt="" style={{ width }} className={`aspect-square object-cover ${colors.length > 1 ? 'rounded-[6%]' : ''}`} />
      ))}
    </div>
  )
}

// The pack photos show the default mix. Any other mix falls back to the exact tiles.
const PHOTO_BLACKS = { 3: 2, 5: 3 }

export default function ProductGallery({ cut, colors }) {
  const count = colors.length
  const hasPhoto = colors.filter((c) => c === 'Schwarz').length === PHOTO_BLACKS[count]
  const slides = [
    [hasPhoto ? asset(`uw/bundle-${cut.toLowerCase()}-${count}.webp`) : null, `${count} × ${cut}: ${colors.join(', ')}`],
    [image(cut, 'Schwarz'), `${cut} in Schwarz`],
    [image(cut, 'Beige'), `${cut} in Beige`],
    [asset('uw/einlage-echt.webp'), 'Innenseite mit Einlage'],
  ]
  const [index, setIndex] = useState(0)
  useEffect(() => setIndex(0), [cut, colors.join()])
  return (
    <div>
      <div className="relative overflow-hidden rounded-[2rem] bg-[#EADFD3]">
        {slides[index][0] ? (
          <img src={slides[index][0]} alt={slides[index][1]} className="aspect-square w-full object-cover" />
        ) : (
          <Selection cut={cut} colors={colors} />
        )}
        {index === 0 && hasPhoto && (
          <span className="absolute right-[3%] top-[3%] grid aspect-square w-[17%] place-content-center rounded-full bg-accent text-center font-heading text-[13px] font-semibold leading-tight text-white md:text-base" aria-hidden="true">
            <span className="text-xl font-bold leading-none md:text-3xl">{count}</span>Stück
          </span>
        )}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {slides.map(([src, alt], i) => (
          <button
            key={i}
            type="button"
            aria-label={alt}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`overflow-hidden rounded-xl border-2 ${i === index ? 'border-accent' : 'border-transparent'}`}
          >
            {src ? <img src={src} alt="" className="aspect-square w-full object-cover" /> : <Selection cut={cut} colors={colors} />}
          </button>
        ))}
      </div>
    </div>
  )
}
