import React from 'react';

interface SmartScannerIconProps {
  size?: number;
  className?: string;
}

/**
 * Official Smart Scanner emblem:
 * Cobalt-blue rounded square featuring a crisp white document frame
 * bisected by a glowing horizontal scan beam.
 */
export const SmartScannerIcon: React.FC<SmartScannerIconProps> = ({
  size = 36,
  className = '',
}) => {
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
      <defs>
        <linearGradient id="ss-cobalt-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2692FF" />
          <stop offset="52%" stopColor="#0381FE" />
          <stop offset="100%" stopColor="#0057C2" />
        </linearGradient>
        <linearGradient id="ss-beam-glow" x1="12" y1="32" x2="52" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="20%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="80%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Cobalt-blue rounded squircle base */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#ss-cobalt-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* Subtle inner document silhouette */}
      <rect
        x="19"
        y="15"
        width="26"
        height="34"
        rx="4"
        fill="#FFFFFF"
        fillOpacity="0.13"
        stroke="#FFFFFF"
        strokeOpacity="0.32"
        strokeWidth="1.4"
      />

      {/* Crisp white document corner brackets */}
      <path
        d="M14 23V16.5C14 14.567 15.567 13 17.5 13H24"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 13H46.5C48.433 13 50 14.567 50 16.5V23"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 41V47.5C50 49.433 48.433 51 46.5 51H40"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 51H17.5C15.567 51 14 49.433 14 47.5V41"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Horizontal scan beam halo + crisp core line */}
      <rect x="11" y="29" width="42" height="6" rx="3" fill="#7CC4FF" fillOpacity="0.32" />
      <line
        x1="12.5"
        y1="32"
        x2="51.5"
        y2="32"
        stroke="url(#ss-beam-glow)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
};
