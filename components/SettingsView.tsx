import React, { useState } from 'react';
import { Theme, UnitSystem } from '../types';
import ToggleSwitch from './ToggleSwitch';
import ConfirmationModal from './ConfirmationModal';

interface SettingsViewProps {
  unitSystem: UnitSystem;
  setUnitSystem: React.Dispatch<React.SetStateAction<UnitSystem>>;
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  setAthletes: React.Dispatch<React.SetStateAction<any[]>>;
  setMeets: React.Dispatch<React.SetStateAction<any[]>>;
  setResults: React.Dispatch<React.SetStateAction<any[]>>;
}

const THEMES: { id: Theme; name: string; gradient: string }[] = [
  { id: 'default', name: 'Default', gradient: 'from-indigo-900 via-purple-900 to-pink-900' },
  { id: 'sunrise', name: 'Sunrise', gradient: 'from-orange-500 via-amber-500 to-yellow-300' },
  { id: 'ocean', name: 'Ocean', gradient: 'from-teal-600 via-sky-500 to-blue-500' },
  { id: 'dusk', name: 'Dusk', gradient: 'from-gray-800 via-gray-700 to-gray-600' },
];

const SettingsView: React.FC<SettingsViewProps> = ({
  unitSystem,
  setUnitSystem,
  theme,
  setTheme,
  setAthletes,
  setMeets,
  setResults,
}) => {
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const handleUnitToggle = () => {
    setUnitSystem(prev => (prev === 'imperial' ? 'metric' : 'imperial'));
  };

  const handleClearData = () => {
    setAthletes([]);
    setMeets([]);
    setResults([]);
    setIsConfirmModalOpen(false);
    // Optionally reset settings too, or leave them.
    // setTheme('default');
    // setUnitSystem('imperial');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-white mb-6 [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Settings</h1>

      <div className="space-y-8">
        {/* Units Section */}
        <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-bold text-white mb-4">Units</h2>
          <div className="flex items-center justify-between">
            <div>
                <p className="text-gray-200">Measurement System</p>
                <p className="text-sm text-gray-400">
                    Currently using: <span className="font-semibold text-brand-accent">{unitSystem === 'imperial' ? 'Imperial (miles, feet)' : 'Metric (km, meters)'}</span>
                </p>
            </div>
            <ToggleSwitch
              checked={unitSystem === 'metric'}
              onChange={handleUnitToggle}
            />
          </div>
        </div>

        {/* Appearance Section */}
        <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4">Appearance</h2>
            <p className="text-gray-200 mb-4">Choose a background theme for the app.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {THEMES.map(themeOption => (
                    <div key={themeOption.id} onClick={() => setTheme(themeOption.id)} className="cursor-pointer">
                        <div className={`h-16 w-full rounded-lg bg-gradient-to-br ${themeOption.gradient} transition-all duration-200 border-2 ${theme === themeOption.id ? 'border-brand-accent scale-105' : 'border-transparent hover:border-white/50'}`}></div>
                        <p className={`text-center mt-2 text-sm font-medium ${theme === themeOption.id ? 'text-brand-accent' : 'text-gray-300'}`}>{themeOption.name}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Data Management Section */}
        <div className="bg-black/20 backdrop-blur-lg border-2 border-red-500/30 p-6 rounded-2xl shadow-xl">
            <h2 className="text-xl font-bold text-red-400 mb-2">Danger Zone</h2>
            <p className="text-gray-300 mb-4 text-sm">This action is irreversible. Please proceed with caution.</p>
            <div className="flex">
                <button
                    onClick={() => setIsConfirmModalOpen(true)}
                    className="w-full sm:w-auto bg-brand-danger/60 hover:bg-brand-danger/80 border border-brand-danger/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                >
                    Clear All Data
                </button>
            </div>
        </div>

      </div>
      
       <ConfirmationModal
            isOpen={isConfirmModalOpen}
            onClose={() => setIsConfirmModalOpen(false)}
            onConfirm={handleClearData}
            title="Clear All Data"
            message="Are you absolutely sure? This will permanently delete all athletes, meets, and results. This action cannot be undone."
        />
    </div>
  );
};

export default SettingsView;