

import React, { useRef, createRef } from 'react';
import { SPORTS } from '../constants';
// Fix: Remove unused import of non-existent type 'AppView'.
// import { AppView } from '../App';

type SportId = typeof SPORTS[number]['id'];

interface HomeViewProps {
  handleNavigate: (view: 'track-and-xc' | 'basketball', element: HTMLElement) => void;
}


const HomeView: React.FC<HomeViewProps> = ({ handleNavigate }) => {
  const cardRefs = useRef<Record<string, React.RefObject<HTMLButtonElement>>>(
    SPORTS.reduce((acc, sport) => {
      acc[sport.id] = createRef<HTMLButtonElement>();
      return acc;
    }, {} as Record<string, React.RefObject<HTMLButtonElement>>)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {SPORTS.map(sport => {
          const isEnabled = sport.enabled;
          const buttonClasses = `relative group bg-black/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/10 flex flex-col items-center justify-center text-center w-full aspect-square transition-all duration-300
            ${isEnabled 
              ? 'hover:shadow-2xl hover:bg-black/30 transform hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-black/50' 
              : 'opacity-60 cursor-not-allowed'
            }`;

          return (
            <button
              key={sport.id}
              ref={cardRefs.current[sport.id]}
              onClick={() => {
                const element = cardRefs.current[sport.id]?.current;
                if (isEnabled && element && (sport.id === 'track-and-xc' || sport.id === 'basketball')) {
                  handleNavigate(sport.id, element);
                }
              }}
              disabled={!isEnabled}
              className={buttonClasses}
              aria-label={isEnabled ? `Navigate to ${sport.name}` : `${sport.name} (Coming Soon)`}
            >
              <div className={`mb-4 text-white ${isEnabled ? 'group-hover:scale-110' : ''} transition-transform duration-300`}>
                <sport.Icon className="h-16 w-16" />
              </div>
              <h2 className="text-base md:text-lg font-bold text-white leading-tight">{sport.name}</h2>
              
              {!isEnabled && (
                <div className="absolute top-3 right-3 bg-gray-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-lg">
                  SOON
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HomeView;