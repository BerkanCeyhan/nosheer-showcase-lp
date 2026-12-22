import React from 'react';

const ROWS = [
  ['Rand', 'meist genäht', 'flach verklebt'],
  ['Vorne', 'ohne Einlage', 'mit Einlage'],
  ['Unter Leggings', 'oft sichtbar', 'unsichtbar'],
  ['Auf der Haut', 'Naht spürbar', 'wie zweite Haut'],
];

const Comparison = () => (
  <section className="w-full bg-accent px-4 py-16 text-white md:py-24">
    <div className="mx-auto max-w-3xl">
      <h2 className="text-4xl font-bold leading-none tracking-tight md:text-5xl">Was drunter den Unterschied macht.</h2>
      <table className="mt-8 w-full border-separate border-spacing-0 text-center text-[15px] leading-tight sm:text-xl">
        <thead>
          <tr>
            <td />
            <th scope="col" className="px-2 py-4 font-medium">Normale Unterhose</th>
            <th scope="col" className="rounded-t-2xl bg-white px-2 py-4 font-heading font-bold text-text">NOSHEER</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, them, us], i) => (
            <tr key={label}>
              <th scope="row" className="border-t border-white/25 py-5 pr-2 text-left font-medium">{label}</th>
              <td className="border-t border-white/25 px-2 py-5">{them}</td>
              <td className={`border-t border-black/10 bg-white px-2 py-5 font-bold text-text ${i === ROWS.length - 1 ? 'rounded-b-2xl' : ''}`}>{us}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Comparison;
