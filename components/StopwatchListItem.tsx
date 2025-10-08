import React, { useState, useMemo, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Athlete } from '../types';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatStopwatchTime } from '../utils/formatters';
import AddAthleteInlineModal from './AddAthleteInlineModal';
import PlusCircleIcon from './icons/PlusCircleIcon';

export interface StopwatchHandle {
  start: () => void;
  stop: () => void;
  reset: () => void;
}

interface StopwatchListItemProps {
  id: string;
  athletes: Athlete[];
  selectedAthleteId: string | null;
  isChecked: boolean;
  onCheckChange: (id: string, isChecked: boolean) => void;
  onAthleteChange: (id: string, athleteId: string | null) => void;
  onAthleteCreated: (athlete: Athlete) => void;
  onAddAsResult: (data: { athleteId: string; mark: string; notes: string }) => void;
}

const StopwatchListItem = forwardRef<StopwatchHandle, StopwatchListItemProps>(({
  id,
  athletes,
  selectedAthleteId,
  isChecked,
  onCheckChange,
  onAthleteChange,
  onAthleteCreated,
  onAddAsResult,
}, ref) => {
  const { time, laps, isRunning, start, stop, reset, lap } = useStopwatch();
  
  const [athleteSearch, setAthleteSearch] = useState('');
  const [isAthleteDropdownOpen, setIsAthleteDropdownOpen] = useState(false);
  const [isAddAthleteInlineModalOpen, setIsAddAthleteInlineModalOpen] = useState(false);
  
  const athletesMap = useMemo(() => new Map(athletes.map(a => [a.id, a])), [athletes]);
  
  useImperativeHandle(ref, () => ({ start, stop, reset }));

  useEffect(() => {
    const selectedAthlete = selectedAthleteId ? athletesMap.get(selectedAthleteId) : null;
    setAthleteSearch(selectedAthlete ? `${selectedAthlete.firstName} ${selectedAthlete.lastName || ''}`.trim() : '');
  }, [selectedAthleteId, athletesMap]);

  const handleAthleteCreated = (newAthlete: Athlete) => {
    onAthleteCreated(newAthlete);
    onAthleteChange(id, newAthlete.id);
    setIsAddAthleteInlineModalOpen(false);
  };
  
  const filteredAthletes = athleteSearch
    ? athletes.filter(a =>
        `${a.firstName} ${a.lastName || ''}`.trim().toLowerCase().includes(athleteSearch.toLowerCase())
      )
    : athletes;

  const handleAddResultClick = () => {
    if (!selectedAthleteId) {
        alert("Please assign an athlete before saving a result.");
        return;
    }
    const finalTime = formatStopwatchTime(time);
    const notes = laps.map((lapTime, index) => `Lap ${index + 1}: ${formatStopwatchTime(lapTime)}`).join('\n');
    onAddAsResult({
        athleteId: selectedAthleteId,
        mark: finalTime,
        notes: notes
    });
  };

  const inputClasses = `block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <>
      <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-3 rounded-2xl shadow-xl flex items-center gap-4">
        {/* Checkbox */}
        <div className="flex-shrink-0">
            <input 
              type="checkbox"
              checked={isChecked}
              onChange={(e) => onCheckChange(id, e.target.checked)}
              className="h-5 w-5 rounded bg-white/10 border-white/30 text-brand-secondary focus:ring-brand-secondary"
            />
        </div>

        <div className="flex-1 min-w-0">
            {/* Top Row */}
            <div className="flex justify-between items-center gap-4 mb-2">
                {/* Athlete Selector */}
                <div className="relative flex-1 min-w-[120px]">
                    <input
                        type="text"
                        value={athleteSearch}
                        onChange={(e) => {
                            setAthleteSearch(e.target.value);
                            if (selectedAthleteId) onAthleteChange(id, null);
                            setIsAthleteDropdownOpen(true);
                        }}
                        onFocus={() => setIsAthleteDropdownOpen(true)}
                        onBlur={() => setTimeout(() => setIsAthleteDropdownOpen(false), 150)}
                        className={inputClasses}
                        placeholder="Assign an athlete..."
                        autoComplete="off"
                    />
                    {isAthleteDropdownOpen && (
                        <div className="absolute z-10 w-full bg-black/50 backdrop-blur-xl border border-white/20 rounded-md mt-1 shadow-lg max-h-48 overflow-y-auto">
                            <ul>
                                {filteredAthletes.map(athlete => (
                                    <li key={athlete.id} 
                                        className="px-4 py-2 cursor-pointer hover:bg-white/10"
                                        onClick={() => {
                                            onAthleteChange(id, athlete.id);
                                            setIsAthleteDropdownOpen(false);
                                        }}>
                                        {`${athlete.firstName} ${athlete.lastName || ''}`.trim()}
                                    </li>
                                ))}
                                {athleteSearch && !filteredAthletes.some(a => `${a.firstName} ${a.lastName || ''}`.trim().toLowerCase() === athleteSearch.toLowerCase()) && (
                                    <li className="px-4 py-2 cursor-pointer hover:bg-white/10 flex items-center gap-2 text-cyan-300"
                                        onClick={() => setIsAddAthleteInlineModalOpen(true)}>
                                        <PlusCircleIcon className="h-5 w-5" /> Create new athlete "{athleteSearch}"
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}
                </div>
                
                {/* Timer display */}
                <p className="flex-shrink-0 text-3xl sm:text-4xl font-mono tracking-tighter text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">
                    {formatStopwatchTime(time)}
                </p>
            </div>
            
            {/* Bottom Row */}
            <div className="flex items-center justify-start gap-2">
                <button onClick={isRunning ? stop : start} className={`w-24 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors ${isRunning ? 'bg-red-500/80 hover:bg-red-500/90' : 'bg-green-500/80 hover:bg-green-500/90'}`}>
                    {isRunning ? 'Stop' : 'Start'}
                </button>
                
                {isRunning ? (
                    <button onClick={lap} className="w-24 bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors">
                        Lap
                    </button>
                ) : (
                    <button onClick={reset} className="w-24 bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors">
                        Reset
                    </button>
                )}

                {!isRunning && time > 0 && (
                    <button
                        onClick={handleAddResultClick}
                        className="bg-brand-accent/80 hover:bg-brand-accent/90 text-brand-primary font-bold py-2 px-3 rounded-lg text-sm transition-colors duration-200 border border-brand-accent/90 whitespace-nowrap ml-auto"
                    >
                        Add as Result
                    </button>
                )}
            </div>
        </div>
      </div>

      <AddAthleteInlineModal 
        isOpen={isAddAthleteInlineModalOpen}
        onClose={() => setIsAddAthleteInlineModalOpen(false)}
        onAthleteCreated={handleAthleteCreated}
        initialFirstName={athleteSearch}
      />
    </>
  );
});

export default StopwatchListItem;
