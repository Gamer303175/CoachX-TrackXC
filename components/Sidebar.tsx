
import React from 'react';
import { MainView } from '../App';
import { TrackView } from './TrackAndXCView';
import LogoIcon from './icons/LogoIcon';
import XIcon from './icons/XIcon';
import CogIcon from './icons/CogIcon';
import RunningPersonIcon from './icons/RunningPersonIcon';
import CanopyTentIcon from './icons/CanopyTentIcon';
import FirstPlaceMedalIcon from './icons/FirstPlaceMedalIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import StopwatchIcon from './icons/StopwatchIcon';
import DownloadIcon from './icons/DownloadIcon';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  mainView: MainView;
  setMainView: (view: MainView) => void;
  currentTrackView: TrackView;
  setTrackView: (view: TrackView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
    isOpen, onClose, mainView, setMainView, currentTrackView, setTrackView 
}) => {
  
  const trackNavItems: { id: TrackView; label:string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LogoIcon className="h-5 w-5" /> },
    { id: 'athletes', label: 'Athletes', icon: <RunningPersonIcon className="h-5 w-5" /> },
    { id: 'meets', label: 'Meets', icon: <CanopyTentIcon className="h-5 w-5" /> },
    { id: 'results', label: 'Results', icon: <FirstPlaceMedalIcon className="h-5 w-5" /> },
    { id: 'performance', label: 'Performance Graphs', icon: <ChartBarIcon className="h-5 w-5" /> },
    { id: 'stopwatch', label: 'Stopwatches', icon: <StopwatchIcon className="h-5 w-5" /> },
    { id: 'import-export', label: 'Import/Export Data', icon: <DownloadIcon className="h-5 w-5" /> },
  ];

  const handleTrackNavigation = (view: TrackView) => {
    if (mainView !== 'track') {
      setMainView('track');
    }
    setTrackView(view);
    onClose();
  }

  const handleSettingsNavigation = () => {
    setMainView('settings');
    onClose();
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-20 left-4 w-72 bg-black/20 backdrop-blur-xl text-white shadow-2xl z-50 transition-all duration-300 ease-in-out origin-top-left border border-white/10 rounded-2xl ${
          isOpen ? 'transform scale-100 opacity-100' : 'transform scale-95 opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sidebar-title"
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
           <div className="flex items-center gap-2">
              <LogoIcon className="h-7 w-7 text-white" />
              <span id="sidebar-title" className="font-bold text-xl">CoachX</span>
            </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10">
            <XIcon className="h-6 w-6" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav className="p-4 max-h-[calc(100vh-10rem)] overflow-y-auto">
          <ul>
            {trackNavItems.map((item) => {
            const isActive = mainView === 'track' && currentTrackView === item.id;
            return (
                <li key={item.id}>
                <button
                    onClick={() => handleTrackNavigation(item.id)}
                    className={`w-full text-left px-3 py-2 my-1 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-3 ${
                    isActive
                        ? 'bg-white/20'
                        : 'hover:bg-white/10'
                    }`}
                >
                    {item.icon}
                    {item.label}
                </button>
                </li>
            );
            })}
        </ul>

          <div className="h-px bg-white/10 my-2"></div>
          <ul>
              <li>
                  <button
                      onClick={handleSettingsNavigation}
                      className={`w-full text-left px-3 py-2 my-1 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-3 ${
                      mainView === 'settings'
                          ? 'bg-white/20'
                          : 'hover:bg-white/10'
                      }`}
                  >
                      <CogIcon className="h-5 w-5" />
                      Settings
                  </button>
              </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
