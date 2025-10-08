
import React from 'react';

const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 119 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 5.25v2.25m0 0v2.25m0-2.25H15M9.75 12.75v2.25m0 0v2.25m0-2.25h2.25M12 3.75l.39.782a.75.75 0 00.728.536h1.602a.75.75 0 01.564 1.23l-1.3 1.895a.75.75 0 00-.218.824l.45 1.76a.75.75 0 01-1.088.827L12 15.45l-1.32.905a.75.75 0 01-1.088-.827l.45-1.76a.75.75 0 00-.218-.824l-1.3-1.895a.75.75 0 01.564-1.23h1.602a.75.75 0 00.728-.536L12 3.75z" />
  </svg>
);

export default TrophyIcon;
