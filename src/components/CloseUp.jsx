import React from 'react';
import { asset } from '../lib/shop';
import ZoomFrame from './ZoomFrame';

// Real shop photo.
const PHOTO = {
  label: 'Nahaufnahme: Frau trägt den Tanga in Schwarz',
  node: <img src={asset('uw/detail-tanga-schwarz.webp')} alt="Nahaufnahme: Frau trägt den Tanga in Schwarz" width="1875" height="1875" loading="lazy" className="block h-auto w-full" />,
};

const CloseUp = () => (
  <section className="w-full bg-background px-4 py-16 md:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
      <div>
        <h2 className="text-4xl font-bold leading-tight tracking-tight text-text md:text-6xl">Ganz nah dran.</h2>
        <p className="mt-3 text-lg leading-snug text-text/80 md:text-xl">
          Weicher Bund und Kanten, die mit Laser geschnitten sind. Tippe aufs Bild und zoom rein.
        </p>
      </div>
      <ZoomFrame slides={[PHOTO]} className="-mx-4 sm:mx-0 sm:rounded-[2rem]" />
    </div>
  </section>
);

export default CloseUp;
