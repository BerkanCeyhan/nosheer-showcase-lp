import React from 'react';
import { asset, euro } from '../lib/shop';

const LINKS = [
  ['Impressum', 'legal-notice'],
  ['Datenschutz', 'privacy-policy'],
  ['Widerrufsrecht', 'refund-policy'],
  ['AGB', 'terms-of-service'],
];

const FooterCTA = ({ packPrice, onConsentSettings }) => (
  <section className="w-full bg-text px-4 pb-32 pt-16 text-center text-white md:pt-24 lg:pb-12">
    <img src={asset('Logo_Nosheer.png')} alt="NOSHEER" className="mx-auto h-8 brightness-0 invert" />
    <h2 className="mt-8 text-4xl font-bold leading-tight tracking-tight md:text-6xl">Anziehen. Keiner sieht’s.</h2>
    <a href="#bundle-selector" className="mt-8 inline-block rounded-full bg-accent px-10 py-4 font-heading text-xl font-semibold text-white transition-colors hover:bg-[#8c3235]">
      3 Stück für {euro(packPrice)}
    </a>
    <nav className="mt-16 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/15 pt-8 text-[15px] text-white/75">
      {LINKS.map(([label, slug]) => (
        <a key={slug} href={`https://nosheer.de/policies/${slug}`} className="hover:text-white">{label}</a>
      ))}
      <button type="button" onClick={onConsentSettings} className="hover:text-white">Cookie-Einstellungen</button>
    </nav>
  </section>
);

export default FooterCTA;
