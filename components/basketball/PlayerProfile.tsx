
import React from 'react';
import { Player } from '../../types';
import ChevronLeftIcon from '../icons/ChevronLeftIcon';
import ChartBarIcon from '../icons/ChartBarIcon';

interface PlayerProfileProps {
  player: Player;
  onBack: () => void;
}

const PlayerProfile: React.FC<PlayerProfileProps> = ({ player, onBack }) => {
  const fullName = `${player.firstName} ${player.lastName || ''}`.trim();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-cyan-300 font-semibold mb-4 hover:underline">
        <ChevronLeftIcon className="h-4 w-4" />
        Back to Players
      </button>
      
      <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">{fullName}</h1>
          {player.position && <p className="text-gray-300">Position: {player.position}</p>}
        </div>
        {player.jerseyNumber && (
            <div className="text-6xl font-bold text-brand-accent opacity-50">
                #{player.jerseyNumber}
            </div>
        )}
      </div>

       <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
          <ChartBarIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
          <h3 className="text-xl font-semibold text-white">Player Stats Coming Soon</h3>
          <p className="text-gray-300 mt-2">Game-by-game statistics and performance summaries will be available here.</p>
        </div>

    </div>
  );
};

export default PlayerProfile;
