import React from 'react'
import { ChevronDown } from 'lucide-react'
import { CUTS, SIZES, asset, euro, image } from '../lib/shop'
import BuyButton from './BuyButton'

const SIZE_CHART = [
  ['Taille', 64, 68, 72, 76],
  ['Länge', 22, 23, 24, 25],
  ['Beinöffnung', '50', '52,8', '55,6', '58,4'],
]

// Icons from the footer of nosheer.de. The shop accepts more methods, these are the ones to show.
const PAYMENTS = [
  ['klarna', 'Klarna'],
  ['paypal', 'PayPal'],
  ['apple_pay', 'Apple Pay'],
  ['google_pay', 'Google Pay'],
  ['visa', 'Visa'],
  ['master', 'Mastercard'],
]

const QUESTIONS = [
  [
    'Was ist der Unterschied zwischen Tanga und Slip?',
    'Der Schnitt hinten. Der Tanga ist hinten schmal und lässt den Po frei. Der Slip hat hinten mehr Stoff und bedeckt mehr. Die Einlage vorne haben beide.',
  ],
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
  const { count, setCount, cuts, setCut, mixCuts, flipCut, sizes, setSize, setSizeAt, mixSizes, toggleMixSizes, colors, flip, askSize, sizeRef, packs, pack, href } = selection
  return (
    <div id="bundle-selector" className="space-y-6">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {/* Price per piece leads. The total has to stay easy to read: it is what the customer pays. */}
        {Object.entries(packs).map(([n, p]) => {
          const instead = p.instead && <span className="text-black/70">statt <s>{euro(p.instead)}</s></span>
          return (
            <Choice key={n} active={count === +n} onClick={() => setCount(+n)} className="flex flex-col items-center px-1 py-3 text-center text-[13px] leading-snug min-[390px]:text-sm min-[390px]:leading-snug sm:text-base sm:leading-snug">
              <span className="text-base">{n} Stück</span>
              <span className={`whitespace-nowrap text-xl font-bold leading-tight min-[360px]:text-2xl min-[360px]:leading-tight sm:text-[2rem] sm:leading-tight ${p.instead ? 'text-accent' : ''}`}>
                {euro(p.price / n)}
              </span>
              {+n === 1 ? (
                <>
                  {instead}
                  <span className="mt-1.5 text-black/70">+ {euro(p.shipping)} Versand</span>
                </>
              ) : (
                <>
                  <span>pro Stück</span>
                  <span className="mt-1.5 font-semibold">gesamt {euro(p.price)}</span>
                  {instead}
                </>
              )}
            </Choice>
          )
        })}
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Schnitt</h2>
        <div className={`grid gap-2 sm:gap-3 ${count > 1 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {CUTS.map((c) => (
            <Choice key={c} active={!mixCuts && cuts[0] === c} onClick={() => setCut(c)} className="px-1 pb-1.5 pt-2 text-center text-base font-medium sm:text-lg">
              <img src={image(c, 'Schwarz')} alt="" className="mx-auto mb-1 h-12 w-12 rounded-lg object-cover" />
              {c}
            </Choice>
          ))}
          {count > 1 && (
            <Choice active={mixCuts} onClick={() => setCut('Mix')} className="px-1 pb-1.5 pt-2 text-center text-base font-medium sm:text-lg">
              <span className="mx-auto mb-1 flex justify-center gap-1">
                {CUTS.map((c) => <img key={c} src={image(c, 'Schwarz')} alt="" className="h-12 w-9 rounded-lg object-cover" />)}
              </span>
              Gemischt
            </Choice>
          )}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold">
          {count === 1 ? 'Farbe' : mixCuts ? 'Teile mischen' : 'Farben mischen'}{' '}
          <span className="font-body text-[15px] font-normal text-black/70">antippen zum Wechseln</span>
        </h2>
        <div className="grid grid-cols-5 gap-2">
          {colors.map((color, i) => (
            <div key={i}>
              <button
                type="button"
                onClick={() => flip(i)}
                aria-label={`Teil ${i + 1}: ${color}. Farbe wechseln`}
                className="w-full rounded-xl border-2 border-black/10 bg-surface p-1 text-center text-[13px] transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <img src={image(cuts[i], color)} alt="" className="aspect-square w-full rounded-lg object-cover" />
                <span className="-mx-1 block py-1 text-xs min-[360px]:text-[13px]">{color}</span>
              </button>
              {mixCuts && (
                <button
                  type="button"
                  onClick={() => flipCut(i)}
                  aria-label={`Teil ${i + 1}: ${cuts[i]}. Schnitt wechseln`}
                  className="mt-1.5 h-11 w-full rounded-xl border-2 border-black/10 bg-surface text-[13px] font-semibold transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {cuts[i]}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div ref={sizeRef}>
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold">
            Größe{' '}
            {count > 1 && (
              <span className="font-body text-[15px] font-normal text-black/70">{mixSizes ? 'pro Teil' : `für alle ${count}`}</span>
            )}
          </h2>
          {count > 1 && (
            <button type="button" onClick={toggleMixSizes} className="-my-2 py-2 text-[15px] underline underline-offset-4 hover:text-accent">
              {mixSizes ? 'Eine Größe für alle' : 'Größen mischen'}
            </button>
          )}
        </div>
        {mixSizes ? (
          <ul className="space-y-2">
            {colors.map((color, i) => (
              <li key={i} className="flex items-center gap-2">
                <img src={image(cuts[i], color)} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                <span className="w-[3.75rem] shrink-0 text-[15px] leading-tight">
                  {mixCuts && <span className="block font-semibold">{cuts[i]}</span>}
                  {color}
                </span>
                <div role="group" aria-label={`Größe für Teil ${i + 1}, ${cuts[i]} ${color}`} className="grid flex-1 grid-cols-4 gap-1.5">
                  {SIZES.map((s) => (
                    <Choice key={s} active={sizes[i] === s} onClick={() => setSizeAt(i, s)} className={`h-11 text-base font-medium ${askSize && !sizes[i] ? '!border-accent/50' : ''}`}>
                      {s}
                    </Choice>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {SIZES.map((s) => (
              <Choice key={s} active={sizes[0] === s} onClick={() => setSize(s)} className="py-3 text-lg font-medium">
                {s}
              </Choice>
            ))}
          </div>
        )}
        {askSize && !href && (
          <p role="alert" className="mt-2 font-medium text-accent">
            {mixSizes ? 'Bitte wähle für jedes Teil eine Größe.' : 'Bitte wähle noch deine Größe.'}
          </p>
        )}
        <SizeChart />
      </div>

      <div>
        <BuyButton selection={selection} className="block w-full rounded-full bg-accent px-6 py-4 text-center font-heading text-xl font-semibold text-white shadow-lg transition-colors hover:bg-[#8c3235] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          {href ? `Zur Kasse · ${euro(pack.price)}` : 'Größe wählen'}
        </BuyButton>
        <ul aria-label="Zahlungsarten" className="mx-auto mt-3.5 grid max-w-xl grid-cols-6 gap-1.5 sm:gap-6">
          {PAYMENTS.map(([file, name]) => (
            <li key={file}><img src={asset(`pay/${file}.svg`)} alt={name} width="38" height="24" className="h-auto w-full" /></li>
          ))}
        </ul>
        <p className="mt-3 text-center text-[15px] text-text/75">
          inkl. MwSt. {pack.shipping ? `zzgl. ${euro(pack.shipping)} Versand` : 'Versand kostenlos'}, 2 bis 4 Tage innerhalb Deutschlands
        </p>
      </div>

      <div className="space-y-2">
        {QUESTIONS.map(([question, answer]) => (
          <details key={question} className="group rounded-xl border-2 border-black/10 bg-surface transition-colors hover:border-black/30 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 font-heading text-base font-semibold leading-snug outline-none sm:text-lg [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-4 pb-4 text-base leading-snug text-text/80">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
