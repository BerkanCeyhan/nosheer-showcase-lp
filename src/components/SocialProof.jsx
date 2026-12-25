import React from 'react';

// Verbatim excerpts from order reviews on nosheer.de.
const REVIEWS = [
  ['Ann-katrin H.', 'Schwarz, L', '… man sieht keinerlei Abdrücke oder Konturen unter einer engen Hose.'],
  ['Petra J.', 'Beige, M', 'Super Passform, unsichtbar unter enger Sportbekleidung und absolut keine Gedanken mehr an Cameltoe!!!!'],
  ['Tanja J.', 'Beige, M', 'Trägt sich wie eine zweite Haut.'],
  ['Lena K.', 'Beige, S', 'Sie sitzen gut, verrutschten nicht, auch nicht beim Sport.'],
];

const SocialProof = () => (
  <section className="w-full bg-background px-4 py-16 md:py-24">
    <div className="mx-auto max-w-6xl">
      <h2 className="text-center text-3xl font-bold tracking-tight text-text md:text-5xl">Das sagen Kundinnen</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
        {REVIEWS.map(([name, variant, text]) => (
          <figure key={name} className="flex flex-col justify-between rounded-2xl bg-surface p-6 md:p-8">
            <blockquote className="font-heading text-xl font-medium leading-snug md:text-2xl">„{text}“</blockquote>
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
