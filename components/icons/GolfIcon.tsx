
import React from 'react';

const GolfIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6H6a6 6 0 006 6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75V3M12 3h.375a3.375 3.375 0 013.375 3.375V9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3h-.375a3.375 3.375 0 00-3.375 3.375V9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 21h6" />
  </svg>
);

export default GolfIcon;
