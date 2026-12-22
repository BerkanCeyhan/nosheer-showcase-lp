import { useEffect, useRef, useState } from 'react'
import { PACKS, SINGLE, CUTS, COLORS, SIZES, euro, image, checkoutUrl, track } from './shop.js'

const SIZE_CHART = [
  ['Taille', 64, 68, 72, 76],
  ['Länge', 22, 23, 24, 25],
  ['Beinöffnung', '50', '52,8', '55,6', '58,4'],
]

const COMPARISON = [
  ['Rand', 'meist genäht', 'flach verklebt'],
  ['Vorne', 'dünner Stoff', 'mit Einlage'],
  ['Unter Leggings', 'oft sichtbar', 'kein Abdruck'],
  ['Beim Training', 'zupfen', 'trainieren'],
]

const REVIEWS = [
  ['review_3.jpg', 'Christin B.', 'Ich liebe diese Produkte, sie sitzen super, kneifen nicht, zwicken nicht und man merkt sie kaum. Und sehen tut man sie auch nicht.'],
  ['review_5.jpg', 'Manuela R.', 'Sitzt einfach super. […] Man kann einfach seine normale Größe nehmen.'],
]

const FAQ = [
  ['Warum nicht einfach ein günstiges Mehrfachpack?', 'Nahtlos gibt es günstiger, aber meist ohne Einlage. Genau die sorgt dafür, dass sich vorne nichts abzeichnet.'],
  ['Wie fällt die Größe aus?', 'Nimm deine normale Größe. Unsicher? Miss eine Unterhose, die dir passt, und vergleiche sie mit der Größentabelle.'],
  ['Schwarz oder Beige?', 'Beige unter hellen Leggings, Schwarz unter dunklen. Im Pack mischst du beides.'],
  ['Was kostet der Versand?', 'Einzeln 2,90 €. Ab 3 Stück ist der Versand innerhalb Deutschlands kostenlos.'],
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

function Gallery({ cut, colors }) {
  const isPhotoPack = cut === 'Tanga' && colors.length === 3 && colors.filter((c) => c === 'Schwarz').length === 2
  const slides = [
    [isPhotoPack ? '/images/uw/pack-3.webp' : null, 'Deine Auswahl'],
    [image(cut, 'Schwarz'), `${cut} in Schwarz`],
    [image(cut, 'Beige'), `${cut} in Beige`],
    ['/images/uw/einlage-echt.webp', 'Innenseite mit Einlage'],
  ]
  const [index, setIndex] = useState(0)
  useEffect(() => setIndex(0), [cut, colors.join()])
  return (
    <div>
      <div className="overflow-hidden rounded-2xl bg-[#EADFD3]">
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

export default function Page() {
  const [count, setCount] = useState(3)
  const [cut, setCut] = useState('Tanga')
  const [size, setSize] = useState(null)
  const [picks, setPicks] = useState(['Schwarz', 'Beige', 'Schwarz', 'Beige', 'Schwarz'])
  const [askSize, setAskSize] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const sizeRef = useRef(null)
  const buyRef = useRef(null)

  const colors = picks.slice(0, count)
  const pack = PACKS[count]

  useEffect(() => {
    track('ViewContent', { content_name: 'Unterwäsche', content_type: 'product_group', currency: 'EUR', value: SINGLE / 100 })
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting))
    observer.observe(buyRef.current)
    return () => observer.disconnect()
  }, [])

  const flip = (i) => setPicks((p) => p.map((c, j) => (j === i ? COLORS[(COLORS.indexOf(c) + 1) % 2] : c)))

  const buy = () => {
    if (!size) {
      setAskSize(true)
      sizeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    // The shop itself reports InitiateCheckout and Purchase, so only AddToCart is sent here.
    track('AddToCart', { content_name: `${count}x ${cut}`, content_type: 'product', num_items: count, currency: 'EUR', value: pack.price / 100 })
    window.location.href = checkoutUrl({ cut, size, colors }, window.location.search)
  }

  const cta = size ? `Zur Kasse · ${euro(pack.price)}` : 'Größe wählen'

  return (
    <div className="pb-24 lg:pb-0">
      <header className="flex justify-center px-5 py-4">
        <img src="/images/Logo_Nosheer.png" alt="NOSHEER" width="430" height="82" className="h-6 w-auto" />
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-x-12 gap-y-5 px-5 pb-16 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:pt-4">
          <div className="lg:col-start-2">
            <h1 className="text-[2.6rem] font-bold leading-none tracking-tight sm:text-6xl">Schluss mit Zupfen.</h1>
            <p className="mt-3 text-lg leading-snug">
              Einlage innen, Rand flach verklebt. Unter der Leggings zeichnet sich nichts ab.
            </p>
          </div>

          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <Gallery cut={cut} colors={colors} />
          </div>

          <div className="space-y-6 lg:col-start-2">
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
                  <Choice key={s} active={size === s} onClick={() => { setSize(s); setAskSize(false) }} className="py-3 text-lg font-medium">
                    {s}
                  </Choice>
                ))}
              </div>
              {askSize && <p role="alert" className="mt-2 font-medium text-accent">Bitte wähle noch deine Größe.</p>}
              <SizeChart />
            </div>

            <div ref={buyRef}>
              <button
                type="button"
                onClick={buy}
                className="w-full rounded-xl bg-accent px-6 py-4 font-heading text-xl font-semibold text-white transition-colors hover:bg-[#8c3235] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {cta}
              </button>
              <p className="mt-3 text-center text-[15px] text-black/75">
                inkl. MwSt.{' '}
                {pack.shipping ? `zzgl. ${euro(pack.shipping)} Versand` : 'Versand kostenlos'}, 2 bis 4 Tage innerhalb Deutschlands
              </p>
            </div>
          </div>
        </section>

        <section className="bg-surface py-16">
          <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-2">
            <div className="relative self-start overflow-hidden rounded-2xl">
              <img src="/images/uw/tanga-pfeile.webp" alt="Tanga mit weichem Bund, verklebtem Rand und Einlage innen" loading="lazy" className="block w-full" width="895" height="1120" />
              <svg viewBox="0 0 1080 1350" className="absolute inset-0 h-full w-full font-heading" aria-hidden="true">
                <g fill="none" stroke="#1a1a1a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M230 262C238 310 236 360 226 412M206 390l19 23 23-19" />
                  <path d="M838 1012C800 960 730 908 628 874M657 862l-31 11 18 28" />
                  <path d="M232 985C240 870 270 765 352 672M320 684l33-14 4 36" />
                </g>
                <g fill="#1a1a1a" fontSize="46">
                  <text x="70" y="180" fontWeight="700" fontSize="58">Weicher Bund</text>
                  <text x="70" y="236">gibt sicheren Halt</text>
                  <text x="60" y="1056" fontWeight="700" fontSize="58">Rand verklebt</text>
                  <text x="60" y="1112">kein Abdruck</text>
                  <text x="620" y="1076" fontWeight="700" fontSize="58">Einlage innen</text>
                  <text x="620" y="1132">kein Cameltoe</text>
                </g>
              </svg>
            </div>
            <div className="flex flex-col gap-5">
              <img src="/images/uw/einlage-echt.webp" alt="Die Einlage auf der Innenseite" loading="lazy" className="min-h-0 w-full flex-1 rounded-2xl object-cover" />
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Das hier fehlt in normalen Unterhosen.</h2>
              <p className="text-lg leading-snug">Die Einlage liegt innen und deckt vorne ab. Von außen siehst du sie nicht.</p>
            </div>
          </div>
        </section>

        <section className="bg-accent py-16 text-white">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-4xl font-bold leading-none tracking-tight sm:text-5xl">Was drunter den Unterschied macht.</h2>
            <table className="mt-8 w-full border-separate border-spacing-0 text-center text-[15px] leading-tight sm:text-xl">
              <thead>
                <tr>
                  <td />
                  <th scope="col" className="px-2 py-4 font-medium">Normale Unterhose</th>
                  <th scope="col" className="rounded-t-2xl bg-white px-2 py-4 font-heading font-bold text-text">NOSHEER</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([label, them, us], i) => (
                  <tr key={label}>
                    <th scope="row" className="border-t border-white/25 py-5 pr-2 text-left font-medium">{label}</th>
                    <td className="border-t border-white/25 px-2 py-5">{them}</td>
                    <td className={`border-t border-black/10 bg-white px-2 py-5 font-bold text-text ${i === COMPARISON.length - 1 ? 'rounded-b-2xl' : ''}`}>{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-16 md:grid-cols-[300px_1fr] md:gap-14">
          <video
            controls
            playsInline
            preload="none"
            poster="/images/uw/poster3.webp"
            className="mx-auto aspect-[9/16] w-full max-w-[300px] rounded-2xl bg-black object-cover"
            src="/images/AQPKdFNUU3q7f4E1epWhxX4-S433-3rbxil-tRj2jsVVyYJm2gtKSYpZus0EVD4tZ5Q_M9Vim_SN5fK-76GpcFC-.mp4"
          />
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">So sitzt sie im Alltag.</h2>
            {REVIEWS.map(([img, name, text]) => (
              <figure key={name} className="flex gap-4">
                <img src={`/images/reviews/${img}`} alt={`Kundenfoto von ${name}`} loading="lazy" className="h-28 w-20 shrink-0 rounded-xl object-cover" />
                <div>
                  <blockquote className="text-lg leading-snug">„{text}“</blockquote>
                  <figcaption className="mt-2 text-[15px] text-black/70">{name}</figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 pb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Kurz geklärt</h2>
          <dl className="mt-6 divide-y divide-black/15 border-y border-black/15">
            {FAQ.map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="font-heading text-xl font-semibold">{q}</dt>
                <dd className="mt-1 text-[17px] leading-snug">{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="bg-text px-5 py-8 text-center text-[15px] text-white/80">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href="https://nosheer.de/policies/legal-notice">Impressum</a>
          <a href="https://nosheer.de/policies/privacy-policy">Datenschutz</a>
          <a href="https://nosheer.de/policies/refund-policy">Widerrufsrecht</a>
          <a href="https://nosheer.de/policies/terms-of-service">AGB</a>
        </nav>
      </footer>

      {showBar && (
        <div className="fixed inset-x-0 bottom-0 z-10 border-t border-black/10 bg-background px-4 py-3 lg:hidden">
          <button type="button" onClick={buy} className="flex w-full items-center justify-between rounded-xl bg-accent px-5 py-3.5 font-heading text-lg font-semibold text-white">
            <span>{count} × {cut}, {euro(pack.price)}</span>
            <span>{size ? 'Zur Kasse' : 'Größe wählen'}</span>
          </button>
        </div>
      )}
    </div>
  )
}
