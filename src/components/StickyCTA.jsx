import React, { useEffect, useState } from 'react';
import { euro } from '../lib/shop';
import BuyButton from './BuyButton';

// Mobile only. Hidden while the buy box itself is on screen.
const StickyCTA = ({ selection }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { rootMargin: '0px 0px -35% 0px' });
    observer.observe(document.getElementById('bundle-selector'));
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-text/10 bg-surface px-4 py-3 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:hidden">
      <BuyButton selection={selection} className="flex w-full items-center justify-between rounded-full bg-accent px-6 py-3.5 font-heading text-lg font-semibold text-white">
        <span>{selection.count} {selection.oneCut ? `× ${selection.cuts[0]}` : 'Stück'}, {euro(selection.pack.price)}</span>
        <span>{selection.href ? 'Zur Kasse' : 'Größe wählen'}</span>
      </BuyButton>
    </div>
  );
};

export default StickyCTA;
