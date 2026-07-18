import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 40 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-all duration-300 hover:scale-105`}
    >
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#094A45" /> {/* primary-teal-dark */}
          <stop offset="50%" stopColor="#0D9488" /> {/* primary-teal */}
          <stop offset="100%" stopColor="#C5A880" /> {/* luxury-gold */}
        </linearGradient>
        <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C5A880" />
          <stop offset="100%" stopColor="#E2C9A1" />
        </linearGradient>
      </defs>
      
      {/* Stylized premium tooth design resembling the wall-mounted logo in her clinical portrait */}
      <path 
        d="M50 25C40 11 18 13 18 34C18 52 34 68 39 82C39.5 83.5 41.5 83.5 42 82C45 70 50 62 56 55" 
        stroke="url(#logo-grad)" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M56 55C64 45 82 45 82 34C82 13 60 11 50 25" 
        stroke="url(#gold-grad)" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      
      {/* Minimalistic sparkle stars indicating cosmetic beauty, brightness and a radiant healthy smile */}
      <path 
        d="M72 18L74.5 21L77 18L74.5 15Z" 
        fill="url(#gold-grad)" 
      />
      <path 
        d="M26 62L27.5 64L29 62L27.5 60Z" 
        fill="#0D9488" 
      />
    </svg>
  );
};
