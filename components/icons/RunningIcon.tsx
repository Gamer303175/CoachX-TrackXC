
import React from 'react';

const RunningIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 4.5a3.75 3.75 0 00-7.5 0v8.25a3.75 3.75 0 007.5 0v-8.25z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 4.5h.375a3.75 3.75 0 013.75 3.75v8.25a3.75 3.75 0 01-7.5 0v-8.25a3.75 3.75 0 013.75-3.75h.375zM12 9.75h.008v.008H12v-.008zM12 12.75h.008v.008H12v-.008zM12 15.75h.008v.008H12v-.008z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 12.75h-1.5a1.5 1.5 0 00-1.5 1.5v4.5a1.5 1.5 0 001.5 1.5h1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 12.75h1.5a1.5 1.5 0 011.5 1.5v4.5a1.5 1.5 0 01-1.5 1.5h-1.5" />
    </svg>
);

export default RunningIcon;
