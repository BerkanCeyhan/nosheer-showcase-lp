import React from 'react';

// A plain link once a size is chosen, so it also works in previews and with "open in new tab".
const BuyButton = ({ selection, className, children }) => {
  const { href, onBuy, onMissingSize } = selection;
  return href
    ? <a href={href} onClick={onBuy} className={className}>{children}</a>
    : <button type="button" onClick={onMissingSize} className={className}>{children}</button>;
};

export default BuyButton;
