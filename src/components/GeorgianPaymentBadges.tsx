import React from 'react';

export const BogBadgeSvg: React.FC = () => (
  <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
    <rect width="36" height="24" rx="5" fill="#FF6B00" />
    <circle cx="13" cy="12" r="5" fill="#FFFFFF" fillOpacity="0.92" />
    <text
      x="20"
      y="15"
      fill="#FFFFFF"
      fontSize="8.5"
      fontWeight="800"
      fontFamily="sans-serif"
    >
      BOG
    </text>
  </svg>
);

export const TbcBadgeSvg: React.FC = () => (
  <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
    <rect width="36" height="24" rx="5" fill="#00AEEF" />
    <path
      d="M7 9H15M11 9V16"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <text
      x="16.5"
      y="15"
      fill="#FFFFFF"
      fontSize="8"
      fontWeight="800"
      fontFamily="sans-serif"
    >
      TBC
    </text>
  </svg>
);

export const AppleGooglePaySvg: React.FC = () => (
  <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
    <rect width="36" height="24" rx="5" fill="#0B132B" />
    <text
      x="18"
      y="15"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="8.5"
      fontWeight="700"
      fontFamily="sans-serif"
    >
      Pay
    </text>
  </svg>
);

export const B2BInvoiceSvg: React.FC = () => (
  <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
    <rect width="36" height="24" rx="5" fill="#1C2541" />
    <text
      x="18"
      y="15"
      textAnchor="middle"
      fill="#10B981"
      fontSize="8.5"
      fontWeight="800"
      fontFamily="sans-serif"
    >
      B2B
    </text>
  </svg>
);
