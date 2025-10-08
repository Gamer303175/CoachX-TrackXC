
import React from 'react';
import ChartBarIcon from '../icons/ChartBarIcon';

const StatsView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
          <ChartBarIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
          <h3 className="text-xl font-semibold text-white">Stat Tracking Coming Soon</h3>
          <p className="text-gray-300 mt-2">Detailed player and team statistics will be available here.</p>
       </div>
    </div>
  );
};

export default StatsView;
