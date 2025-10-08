import React, { useState, useEffect } from 'react';
import { Athlete, Meet, Result } from '../types';
import { ALL_EVENTS } from '../constants';
import TrashIcon from './icons/TrashIcon';

interface EditResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (result: Result) => void;
  onDelete: () => void;
  result: Result;
  meets: Meet[];
  athlete?: Athlete;
}

const EditResultModal: React.FC<EditResultModalProps> = ({ 
    isOpen, onClose, onSave, onDelete, result, meets, athlete
}) => {
  const [meetId, setMeetId] = useState('');
  const [event, setEvent] = useState('');
  const [mark, setMark] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  useEffect(() => {
    if (result) {
      setMeetId(result.meetId);
      setEvent(result.event);
      setMark(result.mark);
      setErrors({});
    }
  }, [result]);

  if (!isOpen || !result) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!meetId) newErrors.meetId = 'Meet selection is required';
    if (!event) newErrors.event = 'Event is required';
    if (!mark.trim()) newErrors.mark = 'Mark is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onSave({
        ...result,
        meetId,
        event, 
        mark: mark.trim(),
    });
    onClose();
  };

  const sortedMeets = [...meets].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const fullName = athlete ? `${athlete.firstName} ${athlete.lastName || ''}`.trim() : '...';
  const inputClasses = `mt-1 block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center overflow-y-auto p-4">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-white">Edit Result</h2>
        <form onSubmit={handleSubmit}>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-200">Athlete</label>
            <p className="mt-1 text-lg font-semibold text-white">{fullName}</p>
          </div>
          
          <div className="mb-4">
            <label htmlFor="edit-meetId" className="block text-sm font-medium text-gray-200">Meet</label>
            <select
              id="edit-meetId"
              value={meetId}
              onChange={(e) => setMeetId(e.target.value)}
              className={`${inputClasses} ${errors.meetId ? 'border-red-500/80' : ''}`}
            >
              <option value="" disabled>Select a meet</option>
              {sortedMeets.map(meet => (
                <option key={meet.id} value={meet.id} className="bg-gray-800">{meet.name} ({new Date(meet.date).toLocaleDateString(undefined, { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' })})</option>
              ))}
            </select>
            {errors.meetId && <p className="text-red-400 text-xs mt-1">{errors.meetId}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="edit-event" className="block text-sm font-medium text-gray-200">Event</label>
            <select
              id="edit-event"
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className={`${inputClasses} ${errors.event ? 'border-red-500/80' : ''}`}
            >
                <option value="" disabled>Select an event</option>
                {ALL_EVENTS.map(e => <option key={e} value={e} className="bg-gray-800">{e}</option>)}
            </select>
             {errors.event && <p className="text-red-400 text-xs mt-1">{errors.event}</p>}
          </div>
          <div className="mb-6">
            <label htmlFor="edit-mark" className="block text-sm font-medium text-gray-200">Mark / Time</label>
            <input
              type="text"
              id="edit-mark"
              value={mark}
              onChange={(e) => setMark(e.target.value)}
              className={`${inputClasses} ${errors.mark ? 'border-red-500/80' : ''}`}
            />
            {errors.mark && <p className="text-red-400 text-xs mt-1">{errors.mark}</p>}
          </div>
          <div className="flex justify-between items-center">
             <button type="button" onClick={onDelete} className="bg-brand-danger/60 hover:bg-brand-danger/80 border border-brand-danger/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors duration-300">
                <TrashIcon className="h-5 w-5" />
                Delete
            </button>
            <div className="flex justify-end gap-4">
                <button type="button" onClick={onClose} className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                    Cancel
                </button>
                <button type="submit" className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                    Save Changes
                </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditResultModal;