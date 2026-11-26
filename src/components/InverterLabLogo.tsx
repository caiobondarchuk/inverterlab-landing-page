import React from 'react';

interface InverterLabLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const InverterLabLogo: React.FC<InverterLabLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const iconSizes = {
    sm: 'h-7 w-auto',
    md: 'h-9 w-auto',
    lg: 'h-11 w-auto',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 132 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSizes[size]}
        aria-hidden="true"
      >
        {/* Entrada senoidal CA */}
        <path
          d="M3 40H10.5C13.5 40 15 26 19.5 26C24 26 26.5 46 31 46C34 46 35.5 38 38 38"
          stroke="#0070F3"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Corpo 3D do inversor */}
        <path
          d="M40 12.5L74 7.5L86 12.5V58.5L74 64.5L40 59.5V12.5Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Lateral direita sombreada com aletas de ventilação */}
        <path
          d="M74 7.5L86 12.5V58.5L74 64.5V7.5Z"
          fill="#0F172A"
        />
        <rect x="78.2" y="18" width="2.4" height="17" rx="1.2" fill="#FFFFFF" />
        <rect x="82.2" y="20" width="2" height="15" rx="1" fill="#FFFFFF" />

        {/* Display LCD da IHM */}
        <rect
          x="46.5"
          y="15.5"
          width="21"
          height="14.5"
          rx="2.2"
          fill="#0070F3"
          stroke="#0F172A"
          strokeWidth="2.4"
        />
        {/* Onda interna no display */}
        <path
          d="M49.5 23.5C51 20 53 20 54.5 23.5C56 26.5 58 26.5 59.5 22.5C61 19 63 20.5 64.5 23.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Teclado da IHM (setas e botões) */}
        <circle cx="52.2" cy="38.5" r="3.6" fill="#0F172A" />
        <path d="M52.2 36.8L54 39.6H50.4L52.2 36.8Z" fill="#FFFFFF" />

        <circle cx="52.2" cy="49.5" r="3.6" fill="#0F172A" />
        <path d="M52.2 51.2L50.4 48.4H54L52.2 51.2Z" fill="#FFFFFF" />

        <circle cx="62.2" cy="38.5" r="3.1" fill="#0F172A" />
        <circle cx="62.2" cy="49.5" r="3.1" fill="#0F172A" />

        {/* Três linhas paralelas de saída trifásica / barramento */}
        <line x1="92" y1="27" x2="127" y2="27" stroke="#0070F3" strokeWidth="4" strokeLinecap="round" />
        <line x1="92" y1="36" x2="127" y2="36" stroke="#0070F3" strokeWidth="4" strokeLinecap="round" />
        <line x1="92" y1="45" x2="127" y2="45" stroke="#0070F3" strokeWidth="4" strokeLinecap="round" />
      </svg>

      <span className={`${textSizes[size]} font-extrabold tracking-tight leading-none`}>
        <span className="text-slate-900">Inverter</span>
        <span className="text-[#0070F3]">Lab</span>
      </span>
    </span>
  );
};
