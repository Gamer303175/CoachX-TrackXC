
import React from 'react';

const BasketballIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12a8.25 8.25 0 0116.5 0M12 2.25c2.422 0 4.68.868 6.364 2.286M12 2.25A9.001 9.001 0 005.636 4.536" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.75c-2.422 0-4.68-.868-6.364-2.286M12 21.75a9.001 9.001 0 006.364-2.214M21.75 12a8.25 8.25 0 01-16.5 0" />
  </svg>
);

export default BasketballIcon;
