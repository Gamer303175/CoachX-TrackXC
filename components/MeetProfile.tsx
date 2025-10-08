import React, { useState, useMemo } from 'react';
import { Meet, Result, Athlete } from '../types';
import EditResultModal from './EditResultModal';
import ConfirmationModal from './ConfirmationModal';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import FirstPlaceMedalIcon from './icons/FirstPlaceMedalIcon';
import PencilIcon from './icons/PencilIcon';

interface MeetProfileProps {
  meet: Meet;
  results: Result[];
  athletes: Athlete[];
  meets: Meet[];
  onBack: () => void;
  onUpdateResult: (result: Result) => void;
  onDeleteResult: (resultId: string) => void;
}

const MeetProfile: React.FC<MeetProfileProps> = ({ meet, results, athletes, meets: allMeets, onBack, onUpdateResult, onDeleteResult }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [resultToEdit, setResultToEdit] = useState<Result | null>(null);
  const [resultToDelete, setResultToDelete] = useState<Result | null>(null);

  const athletesMap = useMemo(() => new Map(athletes.map(a => [a.id, a])), [athletes]);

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
    const athleteA = athletesMap.get(a.athleteId);
    const athleteB = athletesMap.get(b.athleteId);
    const nameA = athleteA ? `${athleteA.firstName} ${athleteA.lastName || ''}`.trim() : '';
    const nameB = athleteB ? `${athleteB.firstName} ${athleteB.lastName || ''}`.trim() : '';
    return nameA.localeCompare(nameB) || a.event.localeCompare(b.event);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-cyan-300 font-semibold mb-4 hover:underline">
        <ChevronLeftIcon className="h-4 w-4" />
        Back to Meets
      </button>
      
      <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl mb-6">
        <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">{meet.name}</h1>
        <p className="text-gray-300">{meet.location}</p>
        <p className="text-gray-300">{new Date(meet.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">Results from this Meet</h2>
      
      {results.length === 0 ? (
          <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
            <FirstPlaceMedalIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
            <h3 className="text-xl font-semibold text-white">No Results Logged for this Meet</h3>
            <p className="text-gray-300 mt-2">Results added for this meet will appear here.</p>
          </div>
      ) : (
          <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10 overflow-auto">
          <table className="w-full text-left">
              <thead className="bg-white/5">
              <tr>
                  <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Athlete</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Event</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Mark</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider text-right">Actions</th>
              </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
              {sortedResults.map(result => {
                  const athlete = athletesMap.get(result.athleteId);
                  if (!athlete) return null;
                  const fullName = `${athlete.firstName} ${athlete.lastName || ''}`.trim();
                  return (
                  <tr key={result.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white">{fullName}</div>
                        {athlete.age && <div className="text-sm text-gray-400">Age: {athlete.age}</div>}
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

      {resultToEdit && (
        <EditResultModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSave={handleSaveResult}
            onDelete={() => handleDeleteClick(resultToEdit)}
            result={resultToEdit}
            meets={allMeets}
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

export default MeetProfile;