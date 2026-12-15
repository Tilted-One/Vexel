import React from 'react';
import { DashboardSymbolId } from '../types/vexel';

interface Props {
  symbolId: DashboardSymbolId;
  size?: number;
  className?: string;
}

export const DashboardSymbolIcon: React.FC<Props> = ({
  symbolId,
  size = 28,
  className = '',
}) => {
  switch (symbolId) {
    case 'check-engine':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <path
            d="M12 10H22M17 10V13M9 17V24M6 20.5H9M9 15H13L15 13H23L25 16H28V20H30V25H27L25 27H14L12 24H9V15Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'oil-pressure':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <path
            d="M5 18L10 15V22H23L29 15L32 16M13 15V11M10 11H16"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 20C31 20 29 23.2 29 24.5C29 25.6 29.9 26.5 31 26.5C32.1 26.5 33 25.6 33 24.5C33 23.2 31 20 31 20Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'battery':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <rect
            x="6"
            y="11"
            width="24"
            height="16"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M10 11V8.5H13V11M23 11V8.5H26V11M10 19H14M22 19H26M24 17V21"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'abs':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <circle
            cx="18"
            cy="18"
            r="9.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M7 11C4.5 14.5 4.5 21.5 7 25M29 11C31.5 14.5 31.5 21.5 29 25"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x="18"
            y="20.5"
            textAnchor="middle"
            fill="currentColor"
            fontSize="7.5"
            fontWeight="800"
          >
            ABS
          </text>
        </svg>
      );
    case 'brake':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <circle
            cx="18"
            cy="18"
            r="9.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M7 11C4.5 14.5 4.5 21.5 7 25M29 11C31.5 14.5 31.5 21.5 29 25M18 13V19M18 22.5V23"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'coolant-temp':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <path
            d="M18 7V21M18 11H23M18 15H23M18 19H23"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="23.5" r="2.8" fill="currentColor" />
          <path
            d="M8 28C10 26.8 12 26.8 14 28C16 29.2 18 29.2 20 28C22 26.8 24 26.8 26 28C27.5 28.9 28.5 29 30 28"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'tpms':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={className}
        >
          <path
            d="M12 10C9 13 8.5 20 11 25H25C27.5 20 27 13 24 10M18 13V19M18 22V22.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 27.5H24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
