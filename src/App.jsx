import React, { useCallback, useEffect, useRef, useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Hero from './components/Hero';
import Mechanism from './components/Mechanism';
import CloseUp from './components/CloseUp';
import Comparison from './components/Comparison';
import VideoGallery from './components/VideoGallery';
import SocialProof from './components/SocialProof';
import ObjectionCrusher from './components/ObjectionCrusher';
import FooterCTA from './components/FooterCTA';
import StickyCTA from './components/StickyCTA';
import ConsentBanner from './components/ConsentBanner';
import { COLORS, CUTS, SALE, checkoutUrl, packsFor } from './lib/shop';
import { loadPixel, readConsent, revokePixel, saveConsent, track } from './lib/consent';

function App() {
  const [consent, setConsent] = useState(readConsent);
  const [onSale, setOnSale] = useState(() => Date.now() < SALE.ends);
  const endSale = useCallback(() => setOnSale(false), []);
  const [count, setCount] = useState(3);
  const [cut, setCut] = useState('Tanga'); // 'Mix' uses pieceCuts
  const [pieceCuts, setPieceCuts] = useState(['Tanga', 'Slip', 'Tanga', 'Slip', 'Tanga']);
  // One size per piece. Unless the visitor mixes sizes, all entries are the same.
  const [allSizes, setAllSizes] = useState(() => Array(5).fill(null));
  const [mixSizes, setMixSizes] = useState(false);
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

  const packs = packsFor(onSale);
  const colors = picks.slice(0, count);
  const sizes = allSizes.slice(0, count);
  const cuts = colors.map((_, i) => (cut === 'Mix' ? pieceCuts[i] : cut));
  const oneCut = cuts.every((c) => c === cuts[0]);
  const selection = {
    count, setCount, cuts, oneCut, setCut, sizes, colors, askSize, sizeRef,
    packs, pack: packs[count],
    mixCuts: cut === 'Mix' && count > 1,
    flipCut: (i) => setPieceCuts((all) => all.map((c, j) => (j === i ? CUTS[(CUTS.indexOf(c) + 1) % CUTS.length] : c))),
    mixSizes: mixSizes && count > 1,
    toggleMixSizes: () => {
      // Back to one size: keep it only if it was the same for every piece.
      if (mixSizes) setAllSizes((all) => Array(5).fill(sizes.every((s) => s === all[0]) ? all[0] : null));
      setMixSizes(!mixSizes);
      setAskSize(false);
    },
    setSize: (s) => { setAllSizes(Array(5).fill(s)); setAskSize(false); },
    setSizeAt: (i, s) => setAllSizes((all) => all.map((old, j) => (j === i ? s : old))),
    flip: (i) => setPicks((p) => p.map((c, j) => (j === i ? COLORS[(COLORS.indexOf(c) + 1) % COLORS.length] : c))),
    href: sizes.every(Boolean) ? checkoutUrl({ cuts, colors, sizes }, window.location.search) : null,
    // The shop itself reports InitiateCheckout and Purchase, so only AddToCart is sent here.
    onBuy: () => track('AddToCart', { content_name: `${count}x ${oneCut ? cuts[0] : 'Tanga/Slip'}`, content_type: 'product', num_items: count, currency: 'EUR', value: packs[count].price / 100 }),
    onMissingSize: () => {
      setAskSize(true);
      sizeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
  };

  return (
    <div className="relative w-full overflow-x-clip">
      {onSale && <AnnouncementBar onEnd={endSale} />}
      <Hero selection={selection} onSale={onSale} />
      <Mechanism />
      <CloseUp />
      <Comparison />
      <VideoGallery />
      <SocialProof />
      <ObjectionCrusher />
      <FooterCTA packPrice={packs[3].price} onConsentSettings={() => setConsent(null)} />
      {consent ? <StickyCTA selection={selection} /> : <ConsentBanner onChoose={choose} />}
    </div>
  );
}

export default App;
