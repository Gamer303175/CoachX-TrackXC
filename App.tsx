
import React, { useState, useEffect } from 'react';
import HamburgerIcon from './components/icons/HamburgerIcon';
import Sidebar from './components/Sidebar';
import SettingsView from './components/SettingsView';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Athlete, Result, Meet, Theme, UnitSystem } from './types';
import LogoIcon from './components/icons/LogoIcon';
import TrackAndXCView, { TrackView } from './components/TrackAndXCView';

export type MainView = 'track' | 'settings';

const App: React.FC = () => {
  const [mainView, setMainView] = useState<MainView>('track');
  const [trackView, setTrackView] = useState<TrackView>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Data
  const [athletes, setAthletes] = useLocalStorage<Athlete[]>('athletes', []);
  const [results, setResults] = useLocalStorage<Result[]>('results', []);
  const [meets, setMeets] = useLocalStorage<Meet[]>('meets', []);
  
  // Global Settings
  const [theme, setTheme] = useLocalStorage<Theme>('theme', 'default');
  const [unitSystem, setUnitSystem] = useLocalStorage<UnitSystem>('unitSystem', 'imperial');

  useEffect(() => {
    const body = document.body;
    body.classList.remove('theme-default', 'theme-sunrise', 'theme-ocean', 'theme-dusk');
    body.classList.add(`theme-${theme}`);
  }, [theme]);
  
  const handleSidebarNavigation = (view: MainView) => {
    setMainView(view);
  }

  const renderView = () => {
    switch (mainView) {
      case 'settings':
        return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
                  <SettingsView
                    unitSystem={unitSystem}
                    setUnitSystem={setUnitSystem}
                    theme={theme}
                    setTheme={setTheme}
                    setAthletes={setAthletes}
                    setMeets={setMeets}
                    setResults={setResults}
                  />
                </div>;
      case 'track':
      default:
        return <TrackAndXCView 
                  athletes={athletes} 
                  setAthletes={setAthletes}
                  results={results}
                  setResults={setResults}
                  meets={meets}
                  setMeets={setMeets}
                  unitSystem={unitSystem}
                  theme={theme}
                  trackView={trackView}
                  setTrackView={setTrackView}
                />;
    }
  };

  const getPageTitle = () => {
    switch (mainView) {
      case 'settings':
        return 'Settings';
      case 'track':
        switch (trackView) {
          case 'dashboard': return 'Track & XC Dashboard';
          case 'athletes': return 'Track & XC: Athletes';
          case 'meets': return 'Track & XC: Meets';
          case 'results': return 'Track & XC: Results';
          case 'performance': return 'Track & XC: Performance';
          case 'stopwatch': return 'Track & XC: Stopwatches';
          case 'import-export': return 'Track & XC: Import/Export';
          default: return 'Track & XC';
        }
      default:
        return 'CoachX';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        mainView={mainView}
        setMainView={handleSidebarNavigation}
        currentTrackView={trackView}
        setTrackView={setTrackView}
      />
      
      <header className="relative h-16 flex-shrink-0 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setIsSidebarOpen(prev => !prev)}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white z-20"
          aria-label="Toggle menu"
          aria-expanded={isSidebarOpen}
        >
          <HamburgerIcon className="h-6 w-6" />
        </button>
        
        <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-auto text-white" />
            <h1 className="text-xl font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)] leading-tight">
                {getPageTitle()}
            </h1>
        </div>
      </header>
      
      <main className="flex-grow">
        <div className="w-full h-full">
            {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
