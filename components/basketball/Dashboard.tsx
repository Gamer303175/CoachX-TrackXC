
import React, { useRef } from 'react';
import UserGroupIcon from '../icons/UserGroupIcon';
import CalendarIcon from '../icons/CalendarIcon';
import ChartBarIcon from '../icons/ChartBarIcon';
import type { BasketballViewType } from './BasketballView';

interface DashboardProps {
  handleNavigate: (view: BasketballViewType, element: HTMLElement) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ handleNavigate }) => {
  const playersCardRef = useRef<HTMLButtonElement>(null);
  const gamesCardRef = useRef<HTMLButtonElement>(null);
  const statsCardRef = useRef<HTMLButtonElement>(null);

  const apps = [
    {
      ref: playersCardRef,
      title: 'Players',
      view: 'players' as BasketballViewType,
      icon: <UserGroupIcon className="h-12 w-12" />,
      color: 'text-cyan-300',
    },
    {
      ref: gamesCardRef,
      title: 'Games',
      view: 'games' as BasketballViewType,
      icon: <CalendarIcon className="h-12 w-12" />,
      color: 'text-orange-300',
    },
    {
      ref: statsCardRef,
      title: 'Stats',
      view: 'stats' as BasketballViewType,
      icon: <ChartBarIcon className="h-12 w-12" />,
      color: 'text-amber-300',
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
