import React from 'react';

const ConsentBanner = ({ onChoose }) => (
  <div role="dialog" aria-label="Einwilligung Meta-Pixel" className="fixed inset-x-0 bottom-0 z-50 border-t border-text/10 bg-surface px-4 py-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
    <div className="mx-auto flex max-w-4xl flex-col gap-3 md:flex-row md:items-center md:gap-8">
      <p className="text-[15px] leading-snug text-text/80">
        Dürfen wir mit dem Meta-Pixel messen, welche Anzeigen funktionieren? Dabei gehen Daten an Meta, auch in die USA. Du kannst das unten auf der Seite jederzeit ändern.{' '}
        <a href="https://nosheer.de/policies/privacy-policy" className="underline underline-offset-2">Datenschutz</a>
      </p>
      <div className="grid shrink-0 grid-cols-2 gap-3">
        {[['denied', 'Ablehnen'], ['granted', 'Erlauben']].map(([value, label]) => (
          <button key={value} type="button" onClick={() => onChoose(value)} className="rounded-full border-2 border-text px-6 py-2.5 font-heading font-semibold transition-colors hover:bg-text hover:text-white">
            {label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default ConsentBanner;
