

import React, { useState, useRef } from 'react';
import Dashboard from './Dashboard';
import AthletesView from './AthletesView';
import MeetsView from './MeetsView';
import ResultsView from './ResultsView';
import PerformanceGraphsView from './PerformanceGraphsView';
import StopwatchView from './StopwatchView';
import ImportExportView from './ImportExportView';
import { Athlete, Result, Meet, Theme, UnitSystem } from '../types';
// Fix: Import XIcon component
import XIcon from './icons/XIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';

export type TrackView = 'dashboard' | 'athletes' | 'meets' | 'results' | 'performance' | 'stopwatch' | 'import-export';

interface TrackAndXCViewProps {
  athletes: Athlete[];
  setAthletes: React.Dispatch<React.SetStateAction<Athlete[]>>;
  results: Result[];
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  unitSystem: UnitSystem;
  theme: Theme;
  trackView: TrackView;
  setTrackView: (view: TrackView) => void;
}

const TrackAndXCView: React.FC<TrackAndXCViewProps> = ({
  athletes, setAthletes, results, setResults, meets, setMeets, trackView, setTrackView
}) => {

  // Animation state for navigating between feature cards (e.g., Dashboard -> Athletes)
  const [isNavigating, setIsNavigating] = useState(false);
  const [isNavigatingBack, setIsNavigatingBack] = useState(false);
  const [animationProps, setAnimationProps] = useState<{ rect: DOMRect; } | null>(null);
  const [cardRect, setCardRect] = useState<DOMRect | null>(null);
  const mainContentRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (targetView: TrackView, element: HTMLElement) => {
    if (isNavigating || isNavigatingBack) return;
    
    const rect = element.getBoundingClientRect();
    setAnimationProps({ rect });
    setCardRect(rect);
    setTrackView(targetView);
    setIsNavigating(true);

    setTimeout(() => {
      setIsNavigating(false);
      setAnimationProps(null);
    }, 500);
  };
  
  const handleNavigateBack = () => {
    if (isNavigating || isNavigatingBack) return;

    if (cardRect) {
      setAnimationProps({ rect: cardRect });
      setIsNavigatingBack(true);

      setTimeout(() => {
        setIsNavigatingBack(false);
        setTrackView('dashboard');
        setAnimationProps(null);
        setCardRect(null);
      }, 500);
    } else {
      setTrackView('dashboard');
    }
  };

  // --- Edit and Delete Handlers ---
  const handleUpdateAthlete = (updatedAthlete: Athlete) => {
    setAthletes(prev => prev.map(a => a.id === updatedAthlete.id ? updatedAthlete : a));
  };

  const handleDeleteAthlete = (athleteId: string) => {
    setAthletes(prev => prev.filter(a => a.id !== athleteId));
    setResults(prev => prev.filter(r => r.athleteId !== athleteId));
  };

  const handleUpdateMeet = (updatedMeet: Meet) => {
    setMeets(prev => prev.map(m => m.id === updatedMeet.id ? updatedMeet : m));
  };

  const handleDeleteMeet = (meetId: string) => {
    setMeets(prev => prev.filter(m => m.id !== meetId));
    setResults(prev => prev.filter(r => r.meetId !== meetId));
  };

  const handleUpdateResult = (updatedResult: Result) => {
    setResults(prev => prev.map(r => r.id === updatedResult.id ? updatedResult : r));
  };

  const handleDeleteResult = (resultId: string) => {
    setResults(prev => prev.filter(r => r.id !== resultId));
  };

  const renderInternalView = () => {
    switch (trackView) {
      case 'athletes':
        return <AthletesView 
                  athletes={athletes} 
                  setAthletes={setAthletes} 
                  results={results} 
                  setResults={setResults} 
                  meets={meets} 
                  setMeets={setMeets}
                  onUpdateAthlete={handleUpdateAthlete}
                  onDeleteAthlete={handleDeleteAthlete}
                  onUpdateResult={handleUpdateResult}
                  onDeleteResult={handleDeleteResult}
                />;
      case 'meets':
        return <MeetsView 
                  meets={meets} 
                  setMeets={setMeets}
                  onUpdateMeet={handleUpdateMeet}
                  onDeleteMeet={handleDeleteMeet}
                  athletes={athletes}
                  results={results}
                  onUpdateResult={handleUpdateResult}
                  onDeleteResult={handleDeleteResult}
                />;
      case 'results':
        return <ResultsView 
                  results={results} 
                  setResults={setResults} 
                  athletes={athletes} 
                  setAthletes={setAthletes} 
                  meets={meets} 
                  setMeets={setMeets} 
                  onUpdateResult={handleUpdateResult}
                  onDeleteResult={handleDeleteResult}
                />;
      case 'performance':
        return <PerformanceGraphsView
                  athletes={athletes}
                  results={results}
                  meets={meets}
                />;
      case 'stopwatch':
        return <StopwatchView
                  athletes={athletes}
                  setAthletes={setAthletes}
                  results={results}
                  setResults={setResults}
                  meets={meets}
                  setMeets={setMeets}
                />;
      case 'import-export':
        return <ImportExportView 
                  athletes={athletes}
                  meets={meets}
                  results={results}
                  setAthletes={setAthletes}
                  setMeets={setMeets}
                  setResults={setResults}
                />;
      case 'dashboard':
      default:
        return <Dashboard handleNavigate={handleNavigate} />;
    }
  };
  
  const isAnimating = isNavigating || isNavigatingBack;
  const fullScreenRect = { top: 16, left: 0, width: window.innerWidth, height: window.innerHeight - 16 };

  return (
    <div className="relative h-full">
      <div ref={mainContentRef} className="w-full h-full">
        <div className={`${isAnimating ? 'invisible' : ''} h-full`}>
            <div className="relative max-w-7xl mx-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 h-full">
                 {trackView !== 'dashboard' && (
                    <button
                        onClick={handleNavigateBack}
                        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full text-white bg-black/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white z-20"
                        aria-label="Back to Dashboard"
                    >
                        <XIcon className="h-6 w-6" />
                    </button>
                )}
                {renderInternalView()}
            </div>
        </div>
      </div>
      
      {isAnimating && animationProps && (
        <div
          className={`fixed bg-black/20 backdrop-blur-lg border border-white/10 z-[100] ${isNavigatingBack ? 'animate-card-collapse' : 'animate-card-expand'} overflow-hidden`}
          style={{
            '--start-top': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).top}px`,
            '--start-left': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).left}px`,
            '--start-width': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).width}px`,
            '--start-height': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).height}px`,
            '--end-top': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).top}px`,
            '--end-left': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).left}px`,
            '--end-width': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).width}px`,
            '--end-height': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).height}px`,
          } as React.CSSProperties}
        >
          <div style={{ animation: `${isNavigatingBack ? 'content-fade-out 0.5s' : 'content-fade-in 0.5s'} cubic-bezier(0.4, 0, 0.2, 1) forwards` }} className="h-full overflow-y-auto">
            <div className="relative max-w-7xl mx-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 h-full">
               {trackView !== 'dashboard' && (
                    <button
                        onClick={handleNavigateBack}
                        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full text-white bg-black/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white z-20"
                        aria-label="Back to Dashboard"
                    >
                        <XIcon className="h-6 w-6" />
                    </button>
                )}
              {renderInternalView()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackAndXCView;