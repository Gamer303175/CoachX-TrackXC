import React, { useState } from 'react';
import { Athlete, Result, Meet } from '../types';
import AddAthleteModal from './AddAthleteModal';
import EditAthleteModal from './EditAthleteModal';
import ConfirmationModal from './ConfirmationModal';
import AthleteProfile from './AthleteProfile';
import PlusIcon from './icons/PlusIcon';
import PencilIcon from './icons/PencilIcon';
import RunningPersonIcon from './icons/RunningPersonIcon';

interface AthletesViewProps {
  athletes: Athlete[];
  setAthletes: React.Dispatch<React.SetStateAction<Athlete[]>>;
  results: Result[];
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  onUpdateAthlete: (athlete: Athlete) => void;
  onDeleteAthlete: (athleteId: string) => void;
  onUpdateResult: (result: Result) => void;
  onDeleteResult: (resultId: string) => void;
}

const AthletesView: React.FC<AthletesViewProps> = ({ 
    athletes, setAthletes, results, setResults, meets, setMeets, 
    onUpdateAthlete, onDeleteAthlete, onUpdateResult, onDeleteResult 
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [athleteToEdit, setAthleteToEdit] = useState<Athlete | null>(null);
  const [athleteToDelete, setAthleteToDelete] = useState<Athlete | null>(null);

  const addAthlete = (athleteData: { firstName: string; lastName?: string; age?: number }) => {
    const newAthlete: Athlete = { 
      id: Date.now().toString(),
      firstName: athleteData.firstName,
      ...(athleteData.lastName && { lastName: athleteData.lastName }),
      ...(athleteData.age && { age: athleteData.age }),
    };
    setAthletes(prev => [...prev, newAthlete]);
  };

  const handleEditClick = (athlete: Athlete) => {
    setAthleteToEdit(athlete);
    setIsEditModalOpen(true);
  };

  const handleSaveAthlete = (updatedAthlete: Athlete) => {
    onUpdateAthlete(updatedAthlete);
    setIsEditModalOpen(false);
    setAthleteToEdit(null);
  };

  const handleDeleteClick = (athlete: Athlete) => {
    setAthleteToDelete(athlete);
    setIsEditModalOpen(false); // Close edit modal if open
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = () => {
    if (athleteToDelete) {
      onDeleteAthlete(athleteToDelete.id);
      setIsConfirmModalOpen(false);
      setAthleteToDelete(null);
      if (selectedAthlete?.id === athleteToDelete.id) {
        setSelectedAthlete(null);
      }
    }
  };

  if (selectedAthlete) {
    return (
      <AthleteProfile
        athlete={selectedAthlete}
        results={results.filter(r => r.athleteId === selectedAthlete.id)}
        setResults={setResults}
        onBack={() => setSelectedAthlete(null)}
        meets={meets}
        setMeets={setMeets}
        onUpdateResult={onUpdateResult}
        onDeleteResult={onDeleteResult}
      />
    );
  }

  const sortedAthletes = [...athletes].sort((a, b) => {
    const nameA = `${a.firstName} ${a.lastName || ''}`.trim();
    const nameB = `${b.firstName} ${b.lastName || ''}`.trim();
    return nameA.localeCompare(nameB);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Athletes</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5" />
          Add Athlete
        </button>
      </div>

      {athletes.length === 0 ? (
         <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
            <RunningPersonIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
            <h3 className="text-xl font-semibold text-white">No Athletes Found</h3>
            <p className="text-gray-300 mt-2">Get started by adding your first athlete!</p>
         </div>
      ) : (
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10 overflow-hidden">
          <ul role="list" className="divide-y divide-white/10">
            {sortedAthletes.map((athlete) => {
                const fullName = `${athlete.firstName} ${athlete.lastName || ''}`.trim();
                return (
                  <li key={athlete.id} className="px-6 py-4 hover:bg-white/5 transition-colors duration-150">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-lg font-medium text-brand-accent">{fullName}</p>
                        {athlete.age && <p className="text-sm text-gray-300">Age: {athlete.age}</p>}
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                            onClick={() => handleEditClick(athlete)}
                            className="text-sm font-semibold text-gray-300 hover:text-white flex items-center gap-1"
                        >
                            <PencilIcon className="h-4 w-4" />
                            Edit
                        </button>
                        <button
                          onClick={() => setSelectedAthlete(athlete)}
                          className="text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                        >
                          View Profile &rarr;
                        </button>
                      </div>
                    </div>
                  </li>
                );
            })}
          </ul>
        </div>
      )}

      <AddAthleteModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddAthlete={addAthlete}
      />
      
      {athleteToEdit && (
        <EditAthleteModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveAthlete}
          onDelete={() => handleDeleteClick(athleteToEdit)}
          athlete={athleteToEdit}
        />
      )}

      {athleteToDelete && (
        <ConfirmationModal
            isOpen={isConfirmModalOpen}
            onClose={() => setIsConfirmModalOpen(false)}
            onConfirm={confirmDelete}
            title="Delete Athlete"
            message={`Are you sure you want to delete ${athleteToDelete.firstName} ${athleteToDelete.lastName || ''}? All of their results will be permanently removed.`}
        />
      )}
    </div>
  );
};

export default AthletesView;