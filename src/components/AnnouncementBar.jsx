import React, { useEffect, useState } from 'react';
import { SALE } from '../lib/shop';

const pad = (n) => String(n).padStart(2, '0');

const AnnouncementBar = ({ onEnd }) => {
  const [now, setNow] = useState(Date.now);
  const left = Math.max(0, Math.ceil((SALE.ends - now) / 1000));

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (left === 0) onEnd();
  }, [left, onEnd]);

  const units = [
    [Math.floor(left / 86400), 'Tage'],
    [Math.floor(left / 3600) % 24, 'Std'],
    [Math.floor(left / 60) % 60, 'Min'],
    [left % 60, 'Sek'],
  ];

  return (
    <div className="flex items-center justify-center gap-3 bg-text px-4 py-2 text-center font-heading text-white">
      <p className="font-extrabold leading-tight min-[360px]:text-lg sm:text-2xl">Neujahrsrabatt</p>
      <div role="timer" aria-label="Zeit bis zum Ende des Neujahrsrabatts" className="flex gap-1 sm:gap-1.5">
        {units.map(([value, label]) => (
          <div key={label} className="w-[2.375rem] rounded-md bg-[#FACC15] py-1 text-text min-[360px]:w-11 sm:w-14">
            <span className="block text-xl font-black leading-none tabular-nums sm:text-2xl sm:leading-none">{pad(value)}</span>
            <span className="block text-xs font-semibold leading-none">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
