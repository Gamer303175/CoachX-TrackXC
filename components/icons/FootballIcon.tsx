
import React from 'react';

const FootballIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a15.35 15.35 0 014.2 0M3.75 6.75a16.5 16.5 0 0016.5 0M12 21.75a15.132 15.132 0 004.2-1.036" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.75c-4.242 0-8.24-1.21-11.25-3.375S.75 12 12 12s11.25 2.14 11.25 6.375-7.008 3.375-11.25 3.375z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008zm0 3h.008v.008H12v-.008zm0 3h.008v.008H12v-.008z" />
  </svg>
);

export default FootballIcon;
