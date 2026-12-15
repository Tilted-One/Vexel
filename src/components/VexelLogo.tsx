import React from 'react';

interface VexelLogoProps {
  className?: string;
  showText?: boolean;
}

export const VexelLogo: React.FC<VexelLogoProps> = ({
  className = '',
  showText = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#1C2541" />
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="9"
          stroke="#3A86FF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Sharp V */}
        <path
          d="M8.5 10.5L19.8 30.5L31.5 10.5"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Diagnostic pulse wave cutting through V */}
        <path
          d="M6 21H13.5L16.5 15L20 26L23.5 17.5L26.5 21H34"
          stroke="#3A86FF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="34" cy="21" r="2.2" fill="#10B981" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-xl font-extrabold tracking-tight text-white">
            Vex<span className="text-[#3A86FF]">el</span>
          </span>
          <span className="text-[10px] font-medium tracking-wider text-slate-300 uppercase">
            Auto AI Tech
          </span>
        </div>
      )}
    </div>
  );
};
