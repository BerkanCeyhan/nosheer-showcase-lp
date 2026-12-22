import React from 'react';
import { Check, X } from 'lucide-react';
import { asset } from '../lib/shop';

// Every row must be backed by the product data on nosheer.de and be false for ordinary sewn underwear.
const ROWS = [
  'Keine Randnaht, die sich abzeichnet',
  'Rand verklebt statt genäht',
  'Einlage vorne gegen Cameltoe',
  'Kanten mit Laser geschnitten',
];

const Comparison = () => (
  <section className="w-full bg-accent px-4 py-16 text-white md:py-24">
    <div className="mx-auto max-w-3xl">
      <h2 className="text-4xl font-bold leading-none tracking-tight md:text-5xl">Was drunter den Unterschied macht.</h2>
      <table className="mt-8 w-full table-fixed border-separate border-spacing-0 text-center">
        <colgroup>
          <col className="w-[44%]" />
          <col className="w-[29%]" />
          <col className="w-[27%]" />
        </colgroup>
        <thead>
          <tr>
            <td />
            <th scope="col" className="rounded-t-2xl bg-white px-2 py-5">
              <img src={asset('Logo_Nosheer.png')} alt="NOSHEER" width="430" height="82" className="mx-auto h-auto w-full max-w-[170px]" />
            </th>
            <th scope="col" className="px-1 py-5 text-[15px] font-medium leading-tight sm:text-xl">Andere Unterhosen</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((label, i) => (
            <tr key={label}>
              <th scope="row" className="border-t border-white/25 py-5 pr-3 text-left text-base font-medium leading-tight sm:text-xl">{label}</th>
              <td className={`border-t border-black/10 bg-white ${i === ROWS.length - 1 ? 'rounded-b-2xl' : ''}`}>
                <Check className="mx-auto h-9 w-9 text-[#15803D] sm:h-11 sm:w-11" strokeWidth={3.5} aria-hidden="true" />
                <span className="sr-only">Ja</span>
              </td>
              <td className="border-t border-white/25">
                <X className="mx-auto h-8 w-8 text-white/80 sm:h-10 sm:w-10" strokeWidth={3} aria-hidden="true" />
                <span className="sr-only">Nein</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-5 text-[15px] text-white/85">Verglichen mit gewöhnlichen, genähten Unterhosen.</p>
    </div>
  </section>
);

export default Comparison;
