import React from 'react'
import { PACKS, CUTS, SIZES, euro, image } from '../lib/shop'
import BuyButton from './BuyButton'

const SIZE_CHART = [
  ['Taille', 64, 68, 72, 76],
  ['Länge', 22, 23, 24, 25],
  ['Beinöffnung', '50', '52,8', '55,6', '58,4'],
]

function Choice({ active, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-xl border-2 bg-surface font-heading transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active ? 'border-accent' : 'border-black/10 hover:border-black/30'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function SizeChart() {
  return (
    <details className="mt-3 text-[15px]">
      <summary className="cursor-pointer underline underline-offset-4">Größentabelle</summary>
      <table className="mt-3 w-full text-center">
        <thead>
          <tr>
            <th className="py-1 text-left font-medium">cm, flach gemessen</th>
            {SIZES.map((s) => <th key={s} className="font-medium">{s}</th>)}
          </tr>
        </thead>
        <tbody>
          {SIZE_CHART.map(([label, ...values]) => (
            <tr key={label} className="border-t border-black/10">
              <td className="py-1.5 text-left">{label}</td>
              {values.map((v) => <td key={v} className="tabular-nums">{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}

export default function BuyBox({ selection }) {
  const { count, setCount, cut, setCut, size, setSize, colors, flip, askSize, sizeRef, pack } = selection
  return (
    <div id="bundle-selector" className="space-y-6">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {Object.entries(PACKS).map(([n, p]) => (
          <Choice key={n} active={count === +n} onClick={() => setCount(+n)} className="px-2 pb-3 pt-3 text-center">
            <span className="block text-base">{n} Stück</span>
            <span className="block whitespace-nowrap text-xl font-bold sm:text-2xl">{euro(p.price)}</span>
            <span className="block text-sm leading-tight text-black/70">
              {+n === 1 ? `+ ${euro(p.shipping)} Versand` : `${euro(Math.round(p.price / n))} pro Stück`}
            </span>
          </Choice>
        ))}
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Schnitt</h2>
        <div className="grid grid-cols-2 gap-3">
          {CUTS.map((c) => (
            <Choice key={c} active={cut === c} onClick={() => setCut(c)} className="flex items-center gap-3 p-2 text-left text-lg font-medium">
              <img src={image(c, 'Schwarz')} alt="" className="h-14 w-14 rounded-lg object-cover" />
              {c}
            </Choice>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold">
          {count === 1 ? 'Farbe' : 'Farben mischen'}{' '}
          <span className="font-body text-[15px] font-normal text-black/70">antippen zum Wechseln</span>
        </h2>
        <div className="grid grid-cols-5 gap-2">
          {colors.map((color, i) => (
            <button
              key={i}
              type="button"
              onClick={() => flip(i)}
              aria-label={`Teil ${i + 1}: ${color}. Farbe wechseln`}
              className="rounded-xl border-2 border-black/10 bg-surface p-1 text-center text-[13px] transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <img src={image(cut, color)} alt="" className="aspect-square w-full rounded-lg object-cover" />
              <span className="block py-1">{color}</span>
            </button>
          ))}
        </div>
      </div>

      <div ref={sizeRef}>
        <h2 className="mb-2 text-lg font-semibold">Größe</h2>
        <div className="grid grid-cols-4 gap-2">
          {SIZES.map((s) => (
            <Choice key={s} active={size === s} onClick={() => setSize(s)} className="py-3 text-lg font-medium">
              {s}
            </Choice>
          ))}
        </div>
        {askSize && <p role="alert" className="mt-2 font-medium text-accent">Bitte wähle noch deine Größe.</p>}
        <SizeChart />
      </div>

      <div>
        <BuyButton selection={selection} className="block w-full rounded-full bg-accent px-6 py-4 text-center font-heading text-xl font-semibold text-white shadow-lg transition-colors hover:bg-[#8c3235] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          {size ? `Zur Kasse · ${euro(pack.price)}` : 'Größe wählen'}
        </BuyButton>
        <p className="mt-3 text-center text-[15px] text-text/75">
          inkl. MwSt. {pack.shipping ? `zzgl. ${euro(pack.shipping)} Versand` : 'Versand kostenlos'}, 2 bis 4 Tage innerhalb Deutschlands
        </p>
      </div>
    </div>
  )
}
