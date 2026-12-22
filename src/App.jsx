import React, { useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import Mechanism from './components/Mechanism';
import Comparison from './components/Comparison';
import VideoGallery from './components/VideoGallery';
import SocialProof from './components/SocialProof';
import ObjectionCrusher from './components/ObjectionCrusher';
import FooterCTA from './components/FooterCTA';
import StickyCTA from './components/StickyCTA';
import ConsentBanner from './components/ConsentBanner';
import { COLORS, PACKS, checkoutUrl } from './lib/shop';
import { loadPixel, readConsent, revokePixel, saveConsent, track } from './lib/consent';

function App() {
  const [consent, setConsent] = useState(readConsent);
  const [count, setCount] = useState(3);
  const [cut, setCut] = useState('Tanga');
  const [size, setSize] = useState(null);
  const [picks, setPicks] = useState(['Schwarz', 'Beige', 'Schwarz', 'Beige', 'Schwarz']);
  const [askSize, setAskSize] = useState(false);
  const sizeRef = useRef(null);

  useEffect(() => {
    if (consent === 'granted') loadPixel();
    if (consent === 'denied') revokePixel();
  }, [consent]);

  const choose = (value) => {
    saveConsent(value);
    setConsent(value);
  };

  const colors = picks.slice(0, count);
  const selection = {
    count, setCount, cut, setCut, size, colors, askSize, sizeRef,
    pack: PACKS[count],
    setSize: (s) => { setSize(s); setAskSize(false); },
    flip: (i) => setPicks((p) => p.map((c, j) => (j === i ? COLORS[(COLORS.indexOf(c) + 1) % COLORS.length] : c))),
    href: size ? checkoutUrl({ cut, size, colors }, window.location.search) : null,
    // The shop itself reports InitiateCheckout and Purchase, so only AddToCart is sent here.
    onBuy: () => track('AddToCart', { content_name: `${count}x ${cut}`, content_type: 'product', num_items: count, currency: 'EUR', value: PACKS[count].price / 100 }),
    onMissingSize: () => {
      setAskSize(true);
      sizeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
  };

  return (
    <div className="relative w-full overflow-x-clip">
      <Hero selection={selection} />
      <Mechanism />
      <Comparison />
      <VideoGallery />
      <SocialProof />
      <ObjectionCrusher />
      <FooterCTA onConsentSettings={() => setConsent(null)} />
      {consent ? <StickyCTA selection={selection} /> : <ConsentBanner onChoose={choose} />}
    </div>
  );
}

export default App;
