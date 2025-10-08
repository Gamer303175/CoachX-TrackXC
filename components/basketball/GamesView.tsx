
import React from 'react';
import CalendarIcon from '../icons/CalendarIcon';

const GamesView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
          <CalendarIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
          <h3 className="text-xl font-semibold text-white">Game Management Coming Soon</h3>
          <p className="text-gray-300 mt-2">Soon you'll be able to schedule games, track scores, and log results.</p>
       </div>
    </div>
  );
};

export default GamesView;
