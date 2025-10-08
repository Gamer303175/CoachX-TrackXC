import React, { useState, useMemo } from 'react';
import { Athlete, Result, Meet } from '../types';
import AddResultModal from './AddResultModal';
import EditResultModal from './EditResultModal';
import ConfirmationModal from './ConfirmationModal';
import PlusIcon from './icons/PlusIcon';
import PencilIcon from './icons/PencilIcon';
import FirstPlaceMedalIcon from './icons/FirstPlaceMedalIcon';

interface ResultsViewProps {
  results: Result[];
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
  athletes: Athlete[];
  setAthletes: React.Dispatch<React.SetStateAction<Athlete[]>>;
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  onUpdateResult: (result: Result) => void;
  onDeleteResult: (resultId: string) => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ 
    results, setResults, athletes, setAthletes, meets, setMeets, 
    onUpdateResult, onDeleteResult 
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const [resultToEdit, setResultToEdit] = useState<Result | null>(null);
  const [resultToDelete, setResultToDelete] = useState<Result | null>(null);

  const athletesMap = useMemo(() => new Map(athletes.map(a => [a.id, a])), [athletes]);
  const meetsMap = useMemo(() => new Map(meets.map(m => [m.id, m])), [meets]);

  const addResult = (result: Omit<Result, 'id'>) => {
    if (!result.athleteId) {
        console.error("Attempted to add a result without an athlete ID.");
        return;
    }
    const newResult: Result = {
        ...result,
        id: Date.now().toString(),
    };
    setResults(prev => [...prev, newResult]);
  };
  
  const handleEditClick = (result: Result) => {
    setResultToEdit(result);
    setIsEditModalOpen(true);
  };
  
  const handleSaveResult = (updatedResult: Result) => {
    onUpdateResult(updatedResult);
    setIsEditModalOpen(false);
    setResultToEdit(null);
  };

  const handleDeleteClick = (result: Result) => {
    setResultToDelete(result);
    setIsEditModalOpen(false);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = () => {
    if (resultToDelete) {
      onDeleteResult(resultToDelete.id);
      setIsConfirmModalOpen(false);
      setResultToDelete(null);
    }
  };

  const sortedResults = [...results].sort((a, b) => {
    const meetA = meetsMap.get(a.meetId);
    const meetB = meetsMap.get(b.meetId);
    if (!meetA || !meetB) return 0;
    return new Date(meetB.date).getTime() - new Date(meetA.date).getTime();
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">All Results</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5" />
          Add Result
        </button>
      </div>

      {results.length === 0 ? (
         <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
            <FirstPlaceMedalIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
            <h3 className="text-xl font-semibold text-white">No Results Found</h3>
            <p className="text-gray-300 mt-2">Get started by adding your first result!</p>
         </div>
      ) : (
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10 overflow-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Athlete</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Meet</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Event</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Mark</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {sortedResults.map((result) => {
                const athlete = athletesMap.get(result.athleteId);
                const meet = meetsMap.get(result.meetId);
                const fullName = athlete ? `${athlete.firstName} ${athlete.lastName || ''}`.trim() : 'Unknown Athlete';
                return (
                  <tr key={result.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white">{fullName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">{meet?.name || 'Unknown Meet'}</div>
                      <div className="text-sm text-gray-400">{meet ? new Date(meet.date).toLocaleDateString(undefined, { timeZone: 'UTC' }) : 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">{result.event}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-brand-accent">{result.mark}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button onClick={() => handleEditClick(result)} className="text-cyan-300 hover:text-cyan-200">
                            <PencilIcon className="h-5 w-5"/>
                            <span className="sr-only">Edit</span>
                        </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <AddResultModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddResult={addResult}
        athletes={athletes}
        setAthletes={setAthletes}
        meets={meets}
        setMeets={setMeets}
      />

      {resultToEdit && (
        <EditResultModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSave={handleSaveResult}
            onDelete={() => handleDeleteClick(resultToEdit)}
            result={resultToEdit}
            meets={meets}
            athlete={athletesMap.get(resultToEdit.athleteId)}
        />
      )}

      {resultToDelete && (
          <ConfirmationModal
              isOpen={isConfirmModalOpen}
              onClose={() => setIsConfirmModalOpen(false)}
              onConfirm={confirmDelete}
              title="Delete Result"
              message="Are you sure you want to delete this result? This action cannot be undone."
          />
      )}
    </div>
  );
};

export default ResultsView;