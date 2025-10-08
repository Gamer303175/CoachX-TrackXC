import React, { useState } from 'react';
import { Meet, Result, Athlete } from '../types';
import AddMeetModal from './AddMeetModal';
import EditMeetModal from './EditMeetModal';
import ConfirmationModal from './ConfirmationModal';
import MeetProfile from './MeetProfile';
import PlusIcon from './icons/PlusIcon';
import PencilIcon from './icons/PencilIcon';
import CanopyTentIcon from './icons/CanopyTentIcon';

interface MeetsViewProps {
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  onUpdateMeet: (meet: Meet) => void;
  onDeleteMeet: (meetId: string) => void;
  results: Result[];
  athletes: Athlete[];
  onUpdateResult: (result: Result) => void;
  onDeleteResult: (resultId: string) => void;
}

const MeetsView: React.FC<MeetsViewProps> = ({ 
    meets, setMeets, onUpdateMeet, onDeleteMeet,
    results, athletes, onUpdateResult, onDeleteResult
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const [meetToEdit, setMeetToEdit] = useState<Meet | null>(null);
  const [meetToDelete, setMeetToDelete] = useState<Meet | null>(null);
  const [selectedMeet, setSelectedMeet] = useState<Meet | null>(null);

  const addMeet = (meet: Omit<Meet, 'id'>) => {
    const newMeet = { ...meet, id: Date.now().toString() };
    setMeets(prev => [...prev, newMeet].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  };
  
  const handleEditClick = (e: React.MouseEvent, meet: Meet) => {
    e.stopPropagation();
    setMeetToEdit(meet);
    setIsEditModalOpen(true);
  };
  
  const handleSaveMeet = (updatedMeet: Meet) => {
    onUpdateMeet(updatedMeet);
    setIsEditModalOpen(false);
    setMeetToEdit(null);
  };

  const handleDeleteClick = (meet: Meet) => {
    setMeetToDelete(meet);
    setIsEditModalOpen(false); // Close edit modal if open
    setIsConfirmModalOpen(true);
  };
  
  const confirmDelete = () => {
    if (meetToDelete) {
      onDeleteMeet(meetToDelete.id);
      setIsConfirmModalOpen(false);
      setMeetToDelete(null);
       if (selectedMeet?.id === meetToDelete.id) {
        setSelectedMeet(null);
      }
    }
  };

  if (selectedMeet) {
    return (
      <MeetProfile
        meet={selectedMeet}
        results={results.filter(r => r.meetId === selectedMeet.id)}
        athletes={athletes}
        meets={meets}
        onBack={() => setSelectedMeet(null)}
        onUpdateResult={onUpdateResult}
        onDeleteResult={onDeleteResult}
      />
    );
  }

  const sortedMeets = [...meets].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Meets</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5" />
          Add Meet
        </button>
      </div>

       {sortedMeets.length === 0 ? (
         <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
            <CanopyTentIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
            <h3 className="text-xl font-semibold text-white">No Meets Scheduled</h3>
            <p className="text-gray-300 mt-2">Get started by adding your first meet!</p>
         </div>
      ) : (
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10 overflow-hidden">
          <ul role="list" className="divide-y divide-white/10">
            {sortedMeets.map((meet) => (
              <li 
                key={meet.id} 
                className="px-6 py-4 hover:bg-white/5 transition-colors duration-150 cursor-pointer"
                onClick={() => setSelectedMeet(meet)}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-medium text-brand-accent">{meet.name}</p>
                    <p className="text-sm text-gray-300">{meet.location}</p>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <p className="text-sm text-gray-200 font-medium">
                      {new Date(meet.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                    </p>
                    <button
                        onClick={(e) => handleEditClick(e, meet)}
                        className="text-sm font-semibold text-gray-300 hover:text-white flex items-center gap-1 relative z-10 p-2 -m-2"
                    >
                        <PencilIcon className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <AddMeetModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddMeet={addMeet}
      />

      {meetToEdit && (
        <EditMeetModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveMeet}
          onDelete={() => handleDeleteClick(meetToEdit)}
          meet={meetToEdit}
        />
      )}

      {meetToDelete && (
        <ConfirmationModal
            isOpen={isConfirmModalOpen}
            onClose={() => setIsConfirmModalOpen(false)}
            onConfirm={confirmDelete}
            title="Delete Meet"
            message={`Are you sure you want to delete the meet "${meetToDelete.name}"? All results from this meet will be permanently removed.`}
        />
      )}

    </div>
  );
};

export default MeetsView;