import { useState } from 'react';
import { SALON_INFO } from '../data/services';
import fallbackLogo from '../assets/logo-fallback.svg';

export default function BrandLogo({ className = 'h-11 sm:h-12 w-auto' }) {
  const [imgSrc, setImgSrc] = useState(SALON_INFO.logoUrl);

  const handleError = () => {
    if (imgSrc !== fallbackLogo) {
      setImgSrc(fallbackLogo);
    }
  };

  return (
    <img
      src={imgSrc}
      onError={handleError}
      alt="D’Hair Studio BL logo"
      referrerPolicy="no-referrer"
      className={`object-contain mix-blend-multiply select-none ${className}`}
    />
  );
}
