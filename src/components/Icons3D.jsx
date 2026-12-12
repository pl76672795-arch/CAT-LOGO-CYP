import React from 'react';

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2.5 22l4.78-1.25A9.96 9.96 0 0 0 12.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.31-5.1-4.51-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.04-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

export function Icon3D({ name, className = 'h-7 w-7' }) {
  const grad = (
    <defs>
      <linearGradient id="g3d" x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF2C6" />
        <stop offset="50%" stopColor="#D4A347" />
        <stop offset="100%" stopColor="#8A5F14" />
      </linearGradient>
    </defs>
  );
  switch (name) {
    case 'grad':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<path d="M16 5L3 11.5L16 18L29 11.5L16 5Z" fill="url(#g3d)" /><path d="M8 14.5V21.5C8 23.8 11.6 26 16 26C20.4 26 24 23.8 24 21.5V14.5" stroke="#E8CB8B" strokeWidth="2" /></svg>;
    case 'dove':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<path d="M26 9C22 9 19 11 17 14C15 10 11 7 6 7C8 12 10 15 13 17C10 18 7 20 5 23C11 23 16 21 20 18C22 16.5 24.5 14 26 9Z" fill="url(#g3d)" /></svg>;
    case 'heart':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<path d="M16 27S5 20.5 5 12.5C5 8.5 8 5.5 11.8 5.5C14 5.5 15.5 6.8 16 8C16.5 6.8 18 5.5 20.2 5.5C24 5.5 27 8.5 27 12.5C27 20.5 16 27 16 27Z" fill="url(#g3d)" /></svg>;
    case 'cross':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<path d="M13.5 4H18.5V11.5H25V16.5H18.5V28H13.5V16.5H7V11.5H13.5V4Z" fill="url(#g3d)" /></svg>;
    case 'ring':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<circle cx="16" cy="18.5" r="8.5" stroke="url(#g3d)" strokeWidth="3.2" /><path d="M12.5 9.5L16 5L19.5 9.5L16 12.5L12.5 9.5Z" fill="#FFF2C6" /></svg>;
    case 'gem':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<path d="M9 6H23L28.5 13L16 27.5L3.5 13L9 6Z" fill="url(#g3d)" /></svg>;
    case 'building':
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<rect x="7" y="5" width="18" height="23" rx="2.5" stroke="url(#g3d)" strokeWidth="2.2" /><path d="M11 10H14M18 10H21M11 15H14M18 15H21M14 28V22H18V28" stroke="#E8CB8B" strokeWidth="1.8" strokeLinecap="round" /></svg>;
    default:
      return <svg className={className} viewBox="0 0 32 32" fill="none">{grad}<path d="M16 4L18.8 11.5L26.5 14L18.8 16.5L16 24L13.2 16.5L5.5 14L13.2 11.5L16 4Z" fill="url(#g3d)" /></svg>;
  }
}
