
import React from 'react';

const VolleyballIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 009-9h-9v9zM12 21a9 9 0 01-9-9h9v9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 019 9h-9V3zM12 3a9 9 0 00-9 9h9V3z" />
  </svg>
);

export default VolleyballIcon;
