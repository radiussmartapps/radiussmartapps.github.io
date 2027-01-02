import React, { useState } from 'react';
import { BRAND_CONFIG } from '../data/scannerData';

interface SmartScannerIconProps {
  size?: number;
  className?: string;
}

/**
 * Renders the official Smart Scanner app icon asset with an instant inline SVG fallback.
 */
export const SmartScannerIcon: React.FC<SmartScannerIconProps> = ({
  size = 36,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={BRAND_CONFIG.appIconSrc}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`object-contain select-none ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0381FE" />
      <rect x="20" y="17" width="24" height="12" rx="3" fill="#FFFFFF" />
      <rect x="20" y="35" width="24" height="12" rx="3" fill="#DCEBFF" />
      <path
        d="M14 22V17C14 14.79 15.79 13 18 13H23M41 13H46C48.21 13 50 14.79 50 17V22M50 42V47C50 49.21 48.21 51 46 51H41M23 51H18C15.79 51 14 49.21 14 47V42"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line
        x1="17"
        y1="32"
        x2="47"
        y2="32"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};
