import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { asset } from '../lib/shop';
import ProductGallery from './ProductGallery';
import BuyBox from './BuyBox';

const Hero = ({ selection }) => {
  const markerRef = useRef(null);

  useEffect(() => {
    const path = markerRef.current.querySelector('path');
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(path, { strokeDashoffset: 0, duration: 0.8, delay: 0.6, ease: 'power2.inOut' });
  }, []);

  return (
    <section className="w-full bg-background px-4 pb-16 md:pb-24">
      <header className="flex justify-center py-4">
        <img src={asset('Logo_Nosheer.png')} alt="NOSHEER" width="430" height="82" className="h-6 w-auto" />
      </header>
      <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-5 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[auto_1fr] lg:pt-4">
        <div className="lg:col-start-2">
          <h1 className="text-[2.35rem] font-bold leading-[1.02] tracking-tight text-text sm:text-5xl">
            Unterwäsche, die man nicht sieht. <span className="block">Auch vorne nicht.</span>
          </h1>
          <p className="mt-3 text-lg leading-snug text-text/80">
            Sitzt wie eine{' '}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">zweite Haut</span>
              <svg ref={markerRef} viewBox="0 0 220 20" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -left-1 top-1/2 z-0 h-[1.2em] w-[calc(100%+8px)] -translate-y-1/2">
                <path d="M3 13 C 55 9, 110 8, 165 10 C 185 11, 205 12, 217 10" fill="none" stroke="#FACC15" strokeWidth="12" strokeLinecap="round" opacity="0.55" />
              </svg>
            </span>
            . Der Rand ist verklebt statt genäht. Vorne liegt eine dünne Einlage gegen Cameltoe.
          </p>
        </div>
        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ProductGallery cut={selection.cut} colors={selection.colors} />
        </div>
        <div className="lg:col-start-2">
          <BuyBox selection={selection} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
