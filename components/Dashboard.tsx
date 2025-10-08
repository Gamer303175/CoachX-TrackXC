
import React, { useRef } from 'react';
import RunningPersonIcon from './icons/RunningPersonIcon';
import FirstPlaceMedalIcon from './icons/FirstPlaceMedalIcon';
import CanopyTentIcon from './icons/CanopyTentIcon';
import StopwatchIcon from './icons/StopwatchIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import DownloadIcon from './icons/DownloadIcon';
// Fix: Use TrackView type and import as type to avoid circular dependency
import type { TrackView } from './TrackAndXCView';

interface DashboardProps {
  handleNavigate: (view: TrackView, element: HTMLElement) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ handleNavigate }) => {
  const athletesCardRef = useRef<HTMLButtonElement>(null);
  const meetsCardRef = useRef<HTMLButtonElement>(null);
  const resultsCardRef = useRef<HTMLButtonElement>(null);
  const stopwatchCardRef = useRef<HTMLButtonElement>(null);
  const performanceCardRef = useRef<HTMLButtonElement>(null);
  const exportCardRef = useRef<HTMLButtonElement>(null);

  const apps = [
    {
      ref: athletesCardRef,
      title: 'Athletes',
      view: 'athletes' as TrackView,
      icon: <RunningPersonIcon className="h-12 w-12" />,
      color: 'text-cyan-300',
    },
    {
      ref: meetsCardRef,
      title: 'Meets',
      view: 'meets' as TrackView,
      icon: <CanopyTentIcon className="h-12 w-12" />,
      color: 'text-orange-300',
    },
    {
      ref: resultsCardRef,
      title: 'Results',
      view: 'results' as TrackView,
      icon: <FirstPlaceMedalIcon className="h-12 w-12" />,
      color: 'text-amber-300',
    },
    {
      ref: stopwatchCardRef,
      title: 'Stopwatches',
      view: 'stopwatch' as TrackView,
      icon: <StopwatchIcon className="h-12 w-12" />,
      color: 'text-green-300',
    },
    {
      ref: performanceCardRef,
      title: 'Performance',
      view: 'performance' as TrackView,
      icon: <ChartBarIcon className="h-12 w-12" />,
      color: 'text-indigo-300',
    },
    {
      ref: exportCardRef,
      title: 'Import/Export Data',
      view: 'import-export' as TrackView,
      icon: <DownloadIcon className="h-12 w-12" />,
      color: 'text-rose-300',
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {apps.map(app => (
          <button
            key={app.view}
            ref={app.ref}
            onClick={() => app.ref.current && handleNavigate(app.view, app.ref.current)}
            className="group bg-black/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/10 flex flex-col items-center justify-center text-center w-full aspect-square hover:shadow-2xl hover:bg-black/30 transform transition-all duration-300 cursor-pointer hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-black/50"
            aria-label={`Navigate to ${app.title}`}
          >
            <div className={`mb-4 ${app.color} group-hover:scale-110 transition-transform duration-300`}>
              {app.icon}
            </div>
            <h2 className="text-lg font-bold text-white">{app.title}</h2>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;