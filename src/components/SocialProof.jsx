import React from 'react';
import { Star } from 'lucide-react';

// Rating and count as shown for the Tanga on nosheer.de (Loox, checked 2026-12-30).
// Do not add the Slip's count: most of its reviews are the same ones listed again.
const RATING = { average: '4,9', count: 279 };

// Verbatim excerpts from order reviews on nosheer.de. Each of these gave 5 stars.
const REVIEWS = [
  ['Ann-katrin H.', 'Schwarz, L', '… man sieht keinerlei Abdrücke oder Konturen unter einer engen Hose.'],
  ['Petra J.', 'Beige, M', 'Super Passform, unsichtbar unter enger Sportbekleidung und absolut keine Gedanken mehr an Cameltoe!!!!'],
  ['Tanja J.', 'Beige, M', 'Trägt sich wie eine zweite Haut.'],
  ['Lena K.', 'Beige, S', 'Sie sitzen gut, verrutschten nicht, auch nicht beim Sport.'],
];

const Stars = ({ label, className }) => (
  <span role="img" aria-label={label} className="flex gap-0.5 text-[#F2A900]">
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={className} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />)}
  </span>
);

const SocialProof = () => (
  <section className="w-full bg-background px-4 py-16 md:py-24">
    <div className="mx-auto max-w-6xl">
      <h2 className="text-center text-3xl font-bold tracking-tight text-text md:text-5xl">Das sagen Kundinnen</h2>
      <div className="mt-5 flex flex-col items-center gap-2">
        <Stars label={`${RATING.average} von 5 Sternen`} className="h-10 w-10 md:h-12 md:w-12" />
        <p className="text-center text-lg text-text md:text-xl">
          <strong className="font-bold">{RATING.average} von 5</strong> aus {RATING.count} Bewertungen zum Tanga im Shop
        </p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
        {REVIEWS.map(([name, variant, text]) => (
          <figure key={name} className="flex flex-col justify-between rounded-2xl bg-surface p-6 md:p-8">
            <Stars label="5 von 5 Sternen" className="h-6 w-6" />
            <blockquote className="mt-3 grow font-heading text-xl font-medium leading-snug md:text-2xl">„{text}“</blockquote>
            <figcaption className="mt-5 text-[15px] text-text/70">{name}, bestellte {variant}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-[15px] text-text/70">
        Auszüge aus Bewertungen zu Bestellungen auf nosheer.de. Alle Bewertungen, auch kritische, stehen dort beim Produkt.
      </p>
    </div>
  </section>
);

export default SocialProof;
