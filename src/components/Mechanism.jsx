import React from 'react';
import { asset } from '../lib/shop';

const POINTS = [
  ['Hinten keine Linie', 'Der Rand ist flach verklebt. Es gibt keine dicke Naht, die sich durchdrückt.'],
  ['Vorne glatter', 'Innen liegt eine dünne Einlage gegen Cameltoe. Sie ist flach und trägt kaum auf.'],
  ['Bleibt, wo sie ist', 'Elastischer Stoff und ein weicher Bund, der mitgeht.'],
];

const Mechanism = () => (
  <section className="w-full bg-surface px-4 py-16 md:py-24">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 lg:flex-row lg:gap-16">
      <div className="relative w-full lg:w-1/2">
        <div className="relative overflow-hidden rounded-[2rem]">
          <img src={asset('uw/tanga-pfeile.webp')} alt="Tanga mit weichem Bund, verklebtem Rand und Einlage innen" loading="lazy" width="895" height="1120" className="block w-full" />
          <svg viewBox="0 0 1080 1350" className="absolute inset-0 h-full w-full font-heading" aria-hidden="true">
            <g fill="none" stroke="#1a1a1a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M230 262C238 310 236 360 226 412M206 390l19 23 23-19" />
              <path d="M838 1012C800 960 730 908 628 874M657 862l-31 11 18 28" />
              <path d="M232 985C240 870 270 765 352 672M320 684l33-14 4 36" />
            </g>
            <g fill="#1a1a1a" fontSize="46">
              <text x="70" y="180" fontWeight="700" fontSize="58">Weicher Bund</text>
              <text x="70" y="236">schneidet nicht ein</text>
              <text x="60" y="1056" fontWeight="700" fontSize="58">Rand verklebt</text>
              <text x="60" y="1112">keine Linie</text>
              <text x="620" y="1076" fontWeight="700" fontSize="58">Einlage innen</text>
              <text x="620" y="1132">gegen Cameltoe</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="w-full lg:w-1/2">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
          Nahtlos können viele. Vorne sieht man es trotzdem.
        </h2>
        <ul className="mt-8 space-y-6">
          {POINTS.map(([title, text]) => (
            <li key={title}>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-1 text-lg leading-snug text-text/75">{text}</p>
            </li>
          ))}
        </ul>
        <figure className="mt-8 flex items-center gap-4">
          <img src={asset('uw/einlage-echt.webp')} alt="Die Einlage auf der Innenseite" loading="lazy" className="h-32 w-32 shrink-0 rounded-2xl object-cover" />
          <figcaption className="text-lg leading-snug text-text/75">So sieht die Einlage von innen aus.</figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default Mechanism;
