import React, { useState, useEffect, useMemo } from 'react';
import { Athlete, Meet, Result } from '../types';
import { ALL_EVENTS } from '../constants';
import AddAthleteInlineModal from './AddAthleteInlineModal';
import PlusCircleIcon from './icons/PlusCircleIcon';

interface AddResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddResult: (result: Omit<Result, 'id'>) => void;
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  athletes?: Athlete[];
  setAthletes?: React.Dispatch<React.SetStateAction<Athlete[]>>;
  fixedAthleteId?: string;
  initialData?: Partial<Omit<Result, 'id'>>;
}

const AddResultModal: React.FC<AddResultModalProps> = ({ 
    isOpen, onClose, onAddResult, meets, setMeets, 
    athletes = [], setAthletes, fixedAthleteId, initialData
}) => {
  const [meetId, setMeetId] = useState('');
  const [event, setEvent] = useState('');
  const [mark, setMark] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // --- Athlete Selection State ---
  const [selectedAthleteId, setSelectedAthleteId] = useState<string | null>(fixedAthleteId || null);
  const [athleteSearch, setAthleteSearch] = useState('');
  const [isAthleteDropdownOpen, setIsAthleteDropdownOpen] = useState(false);
  const [isAddAthleteInlineModalOpen, setIsAddAthleteInlineModalOpen] = useState(false);
  
  const athletesMap = useMemo(() => new Map(athletes.map(a => [a.id, a])), [athletes]);
  
  // Update athlete search input when selected athlete changes
  useEffect(() => {
    const selectedAthlete = selectedAthleteId ? athletesMap.get(selectedAthleteId) : null;
    if (selectedAthlete) {
      setAthleteSearch(`${selectedAthlete.firstName} ${selectedAthlete.lastName || ''}`.trim());
    }
  }, [selectedAthleteId, athletesMap]);


  // --- New Meet State ---
  const [newMeetName, setNewMeetName] = useState('');
  const [newMeetDate, setNewMeetDate] = useState('');
  const [newMeetLocation, setNewMeetLocation] = useState('');
  
  // Reset state when modal is opened/closed or initial data changes
  useEffect(() => {
    if (isOpen) {
        const athleteIdToSet = fixedAthleteId || initialData?.athleteId || null;
        setSelectedAthleteId(athleteIdToSet);
        if (!athleteIdToSet) {
          setAthleteSearch('');
        }
        setMeetId(initialData?.meetId || '');
        setEvent(initialData?.event || '');
        setMark(initialData?.mark || '');
        setNotes(initialData?.notes || '');
    } else {
      setMeetId('');
      setEvent('');
      setMark('');
      setNotes('');
      setNewMeetName('');
      setNewMeetDate('');
      setNewMeetLocation('');
      setErrors({});
      setIsAthleteDropdownOpen(false);
    }
  }, [isOpen, fixedAthleteId, initialData]);

  if (!isOpen) return null;

  const handleAthleteCreated = (newAthlete: Athlete) => {
    if (setAthletes) {
        setAthletes(prev => [...prev, newAthlete]);
        setSelectedAthleteId(newAthlete.id);
        setIsAddAthleteInlineModalOpen(false);
        setIsAthleteDropdownOpen(false);
    }
  };

  const filteredAthletes = athleteSearch
    ? athletes.filter(a =>
        `${a.firstName} ${a.lastName || ''}`.trim().toLowerCase().includes(athleteSearch.toLowerCase())
      )
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    let finalMeetId = meetId;

    if (meetId === '_new_') {
      if (!newMeetName.trim()) newErrors.newMeetName = 'New meet name is required';
      if (!newMeetDate) newErrors.newMeetDate = 'New meet date is required';
      if (!newMeetLocation.trim()) newErrors.newMeetLocation = 'New meet location is required';

      if (Object.keys(newErrors).length === 0) {
        const newMeet: Meet = {
          id: Date.now().toString(),
          name: newMeetName.trim(),
          date: newMeetDate,
          location: newMeetLocation.trim(),
        };
        setMeets(prev => [...prev, newMeet]);
        finalMeetId = newMeet.id;
      }
    } else {
      if (!meetId) newErrors.meetId = 'Meet selection is required';
    }

    if (!event) newErrors.event = 'Event is required';
    if (!mark.trim()) newErrors.mark = 'Mark is required';
    if (!selectedAthleteId) newErrors.athleteId = 'Athlete is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    if (selectedAthleteId && finalMeetId) {
        onAddResult({
            athleteId: selectedAthleteId,
            meetId: finalMeetId,
            event, 
            mark: mark.trim(),
            notes: notes.trim() || undefined
        });
        onClose();
    }
  };

  const sortedMeets = [...meets].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const inputClasses = `mt-1 block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <>
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center overflow-y-auto p-4">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-white">Add New Result</h2>
        <form onSubmit={handleSubmit}>
          {!fixedAthleteId && (
             <div className="mb-4 relative">
                <label htmlFor="athleteId" className="block text-sm font-medium text-gray-200">Athlete</label>
                <input
                    type="text"
                    id="athleteId"
                    value={athleteSearch}
                    onChange={(e) => {
                        setAthleteSearch(e.target.value);
                        setSelectedAthleteId(null);
                        setIsAthleteDropdownOpen(true);
                    }}
                    onFocus={() => setIsAthleteDropdownOpen(true)}
                    onBlur={() => setTimeout(() => setIsAthleteDropdownOpen(false), 150)} // Delay to allow click
                    className={`${inputClasses} ${errors.athleteId ? 'border-red-500/80' : ''}`}
                    placeholder="Search for an athlete..."
                    autoComplete="off"
                />
                 {isAthleteDropdownOpen && (
                    <div className="absolute z-10 w-full bg-black/50 backdrop-blur-xl border border-white/20 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                        <ul>
                            {filteredAthletes.map(athlete => (
                                <li key={athlete.id} 
                                    className="px-4 py-2 cursor-pointer hover:bg-white/10"
                                    onClick={() => {
                                        setSelectedAthleteId(athlete.id);
                                        setIsAthleteDropdownOpen(false);
                                    }}>
                                    {`${athlete.firstName} ${athlete.lastName || ''}`.trim()}
                                </li>
                            ))}
                            {athleteSearch && (
                                <li className="px-4 py-2 cursor-pointer hover:bg-white/10 flex items-center gap-2 text-cyan-300"
                                    onClick={() => {
                                        setIsAddAthleteInlineModalOpen(true)
                                        setIsAthleteDropdownOpen(false);
                                    }}>
                                    <PlusCircleIcon className="h-5 w-5" /> Create new athlete "{athleteSearch}"
                                </li>
                            )}
                        </ul>
                    </div>
                )}
                {errors.athleteId && <p className="text-red-400 text-xs mt-1">{errors.athleteId}</p>}
            </div>
          )}
          
          <div className="mb-4">
            <label htmlFor="meetId" className="block text-sm font-medium text-gray-200">Meet</label>
            <select
              id="meetId"
              value={meetId}
              onChange={(e) => setMeetId(e.target.value)}
              className={`${inputClasses} ${errors.meetId ? 'border-red-500/80' : ''}`}
            >
              <option value="" disabled>Select a meet</option>
              {sortedMeets.map(meet => (
                <option key={meet.id} value={meet.id} className="bg-gray-800">{meet.name} ({new Date(meet.date).toLocaleDateString(undefined, { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' })})</option>
              ))}
              <option value="_new_" className="bg-gray-800 font-bold text-cyan-300">-- Create New Meet --</option>
            </select>
            {errors.meetId && <p className="text-red-400 text-xs mt-1">{errors.meetId}</p>}
          </div>
          
          {meetId === '_new_' && (
            <div className="p-4 border border-white/10 rounded-md mb-4 bg-white/5">
               <h3 className="text-lg font-semibold mb-2 text-white">New Meet Details</h3>
               <div className="mb-4">
                  <label htmlFor="newMeetName" className="block text-sm font-medium text-gray-200">Meet Name</label>
                  <input type="text" id="newMeetName" value={newMeetName} onChange={e => setNewMeetName(e.target.value)} className={`${inputClasses} ${errors.newMeetName ? 'border-red-500/80' : ''}`} />
                  {errors.newMeetName && <p className="text-red-400 text-xs mt-1">{errors.newMeetName}</p>}
               </div>
               <div className="mb-4">
                  <label htmlFor="newMeetDate" className="block text-sm font-medium text-gray-200">Date</label>
                  <input type="date" id="newMeetDate" value={newMeetDate} onChange={e => setNewMeetDate(e.target.value)} className={`${inputClasses} ${errors.newMeetDate ? 'border-red-500/80' : ''}`} />
                  {errors.newMeetDate && <p className="text-red-400 text-xs mt-1">{errors.newMeetDate}</p>}
               </div>
               <div>
                  <label htmlFor="newMeetLocation" className="block text-sm font-medium text-gray-200">Location</label>
                  <input type="text" id="newMeetLocation" value={newMeetLocation} onChange={e => setNewMeetLocation(e.target.value)} className={`${inputClasses} ${errors.newMeetLocation ? 'border-red-500/80' : ''}`} placeholder="e.g. City Stadium" />
                  {errors.newMeetLocation && <p className="text-red-400 text-xs mt-1">{errors.newMeetLocation}</p>}
               </div>
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="event" className="block text-sm font-medium text-gray-200">Event</label>
            <select
              id="event"
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className={`${inputClasses} ${errors.event ? 'border-red-500/80' : ''}`}
            >
                <option value="" disabled>Select an event</option>
                {ALL_EVENTS.map(e => <option key={e} value={e} className="bg-gray-800">{e}</option>)}
            </select>
             {errors.event && <p className="text-red-400 text-xs mt-1">{errors.event}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="mark" className="block text-sm font-medium text-gray-200">Mark / Time</label>
            <input
              type="text"
              id="mark"
              value={mark}
              onChange={(e) => setMark(e.target.value)}
              className={`${inputClasses} ${errors.mark ? 'border-red-500/80' : ''}`}
              placeholder="e.g., 10.84 or 16:45.2"
            />
            {errors.mark && <p className="text-red-400 text-xs mt-1">{errors.mark}</p>}
          </div>
           <div className="mb-6">
            <label htmlFor="notes" className="block text-sm font-medium text-gray-200">Additional Notes</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`${inputClasses} min-h-[6rem]`}
              placeholder="e.g., Lap times, weather conditions, etc."
            />
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Cancel
            </button>
            <button type="submit" className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Add Result
            </button>
          </div>
        </form>
      </div>
    </div>

    {setAthletes && (
      <AddAthleteInlineModal 
        isOpen={isAddAthleteInlineModalOpen}
        onClose={() => setIsAddAthleteInlineModalOpen(false)}
        onAthleteCreated={handleAthleteCreated}
        initialFirstName={athleteSearch}
      />
    )}
    </>
  );
};

export default AddResultModal;