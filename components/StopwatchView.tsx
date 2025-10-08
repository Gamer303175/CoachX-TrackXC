import React, { useState, useEffect, createRef, useRef } from 'react';
import { Athlete, Meet, Result } from '../types';
import PlusIcon from './icons/PlusIcon';
import StopwatchIcon from './icons/StopwatchIcon';
import StopwatchListItem, { StopwatchHandle } from './StopwatchListItem';
import AddResultModal from './AddResultModal';

interface StopwatchViewProps {
  athletes: Athlete[];
  setAthletes: React.Dispatch<React.SetStateAction<Athlete[]>>;
  results: Result[];
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
}

type Stopwatch = {
  id: string;
  athleteId: string | null;
};

const StopwatchView: React.FC<StopwatchViewProps> = ({ 
  athletes, setAthletes, results, setResults, meets, setMeets 
}) => {
  const [stopwatches, setStopwatches] = useState<Stopwatch[]>([{ id: Date.now().toString(), athleteId: null }]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const stopwatchRefs = useRef<{ [key: string]: React.RefObject<StopwatchHandle> }>({});

  const [isAddResultModalOpen, setIsAddResultModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState<Partial<Omit<Result, 'id'>> | undefined>(undefined);

  // Animation states
  const [newStopwatchIds, setNewStopwatchIds] = useState<Set<string>>(new Set());
  const [deletingStopwatchIds, setDeletingStopwatchIds] = useState<Set<string>>(new Set());
  
  // Ensure refs are created for each stopwatch
  stopwatches.forEach(sw => {
    if (!stopwatchRefs.current[sw.id]) {
      stopwatchRefs.current[sw.id] = createRef<StopwatchHandle>();
    }
  });

  useEffect(() => {
    if (newStopwatchIds.size > 0) {
      const timer = setTimeout(() => setNewStopwatchIds(new Set()), 300);
      return () => clearTimeout(timer);
    }
  }, [newStopwatchIds]);

  const handleAthleteCreated = (newAthlete: Athlete) => {
    setAthletes(prev => [...prev, newAthlete]);
  };

  const handleUpdateStopwatch = (id: string, newAthleteId: string | null) => {
    setStopwatches(prev => prev.map(sw => sw.id === id ? { ...sw, athleteId: newAthleteId } : sw));
  };
  
  const handleAddStopwatch = () => {
    const newId = Date.now().toString();
    const newStopwatch = { id: newId, athleteId: null };
    setStopwatches(prev => [...prev, newStopwatch]);
    setNewStopwatchIds(prev => new Set(prev).add(newId));
  };
  
  const handleSelectionChange = (id: string, isChecked: boolean) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (isChecked) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  };
  
  const handleBulkStart = () => {
    selectedIds.forEach(id => {
      stopwatchRefs.current[id]?.current?.start();
    });
  };

  const handleBulkRemove = () => {
    const idsToDelete = Array.from(selectedIds);
    setDeletingStopwatchIds(new Set(idsToDelete));
    
    setTimeout(() => {
        setStopwatches(prev => {
            const remaining = prev.filter(sw => !idsToDelete.includes(sw.id));
            if (remaining.length === 0) {
                const newId = Date.now().toString();
                setNewStopwatchIds(new Set([newId]));
                return [{ id: newId, athleteId: null }];
            }
            return remaining;
        });
        setSelectedIds(new Set());
        setDeletingStopwatchIds(new Set());
    }, 300);
  };
  
  const handleAddAsResult = (data: Partial<Omit<Result, 'id'>>) => {
    setModalInitialData(data);
    setIsAddResultModalOpen(true);
  };

  const onAddResult = (result: Omit<Result, 'id'>) => {
    const newResult: Result = { ...result, id: Date.now().toString() };
    setResults(prev => [...prev, newResult]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Stopwatches</h1>
             {selectedIds.size > 0 && (
                <div className="flex items-center gap-4 animate-slide-in-left">
                    <button
                        onClick={handleBulkStart}
                        className="bg-green-500/80 hover:bg-green-500/90 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                        Start ({selectedIds.size})
                    </button>
                    <button
                        onClick={handleBulkRemove}
                        className="bg-red-500/80 hover:bg-red-500/90 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                        Remove ({selectedIds.size})
                    </button>
                </div>
            )}
        </div>
        
        {stopwatches.length === 0 ? (
             <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
                <StopwatchIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
                <h3 className="text-xl font-semibold text-white">No Stopwatches</h3>
                <p className="text-gray-300 mt-2">Click "Add Stopwatch" to start timing.</p>
             </div>
        ) : (
            <div className="space-y-4">
            {stopwatches.map(sw => {
                const swClassName = `transition-opacity duration-300
                    ${newStopwatchIds.has(sw.id) ? 'animate-slide-in-left' : ''}
                    ${deletingStopwatchIds.has(sw.id) ? 'animate-slide-out-right' : ''}`;
                
                return (
                    <div key={sw.id} className={swClassName}>
                        <StopwatchListItem 
                            ref={stopwatchRefs.current[sw.id]}
                            id={sw.id}
                            athletes={athletes}
                            selectedAthleteId={sw.athleteId}
                            onAthleteChange={handleUpdateStopwatch}
                            onAthleteCreated={handleAthleteCreated}
                            isChecked={selectedIds.has(sw.id)}
                            onCheckChange={handleSelectionChange}
                            onAddAsResult={handleAddAsResult}
                        />
                    </div>
                );
            })}
            </div>
        )}

        <div className="mt-6">
            <button onClick={handleAddStopwatch} className="w-full bg-white/5 hover:bg-white/10 border border-dashed border-white/20 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300">
                <PlusIcon className="h-5 w-5"/>
                Add Stopwatch
            </button>
        </div>
        
        <AddResultModal 
            isOpen={isAddResultModalOpen}
            onClose={() => setIsAddResultModalOpen(false)}
            onAddResult={onAddResult}
            athletes={athletes}
            setAthletes={setAthletes}
            meets={meets}
            setMeets={setMeets}
            initialData={modalInitialData}
        />
    </div>
  );
};

export default StopwatchView;