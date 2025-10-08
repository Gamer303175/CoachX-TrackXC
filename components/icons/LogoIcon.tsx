import React from 'react';

// This SVG is a faithful representation of the provided track logo image.
// It is constructed from individual path segments to create the full oval
// with the characteristic breaks on both the left and right sides.
const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      {/* --- Lanes with break on the LEFT --- */}
      {/* Lane 1 (outermost) */}
      <path d="M5 40 A 35 35 0 0 1 75 40 V 80 A 35 35 0 0 1 5 80 V 65 M5 55 V 40" />
      {/* Lane 2 */}
      <path d="M13 40 A 27 27 0 0 1 67 40 V 80 A 27 27 0 0 1 13 80 V 65 M13 55 V 40" />
      
      {/* --- Lanes with break on the RIGHT --- */}
      {/* Lane 3 */}
      <path d="M21 40 A 19 19 0 0 1 59 40 V 55 M59 65 V 80 A 19 19 0 0 1 21 80 V 40" />
      {/* Lane 4 (innermost) */}
      <path d="M29 40 A 11 11 0 0 1 51 40 V 55 M51 65 V 80 A 11 11 0 0 1 29 80 V 40" />

      {/* --- Connectors --- */}
      <path d="M5 55 H 13" /> {/* Left Top Connector */}
      <path d="M5 65 H 13" /> {/* Left Bottom Connector */}
      <path d="M51 55 H 59" /> {/* Right Top Connector */}
      <path d="M51 65 H 59" /> {/* Right Bottom Connector */}
    </g>
  </svg>
);

export default LogoIcon;
