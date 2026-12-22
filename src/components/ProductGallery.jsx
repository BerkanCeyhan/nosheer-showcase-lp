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

export default function ProductGallery({ cut, colors }) {
  const isPhotoPack = cut === 'Tanga' && colors.length === 3 && colors.filter((c) => c === 'Schwarz').length === 2
  const slides = [
    [isPhotoPack ? asset('uw/pack-3.webp') : null, 'Deine Auswahl'],
    [image(cut, 'Schwarz'), `${cut} in Schwarz`],
    [image(cut, 'Beige'), `${cut} in Beige`],
    [asset('uw/einlage-echt.webp'), 'Innenseite mit Einlage'],
  ]
  const [index, setIndex] = useState(0)
  useEffect(() => setIndex(0), [cut, colors.join()])
  return (
    <div>
      <div className="overflow-hidden rounded-[2rem] bg-[#EADFD3]">
        {slides[index][0] ? (
          <img src={slides[index][0]} alt={slides[index][1]} className="aspect-square w-full object-cover object-[50%_72%]" />
        ) : (
          <Selection cut={cut} colors={colors} />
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
