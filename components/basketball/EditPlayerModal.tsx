
import React, { useState, useEffect } from 'react';
import { Player } from '../../types';
import TrashIcon from '../icons/TrashIcon';

interface EditPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (player: Player) => void;
  onDelete: () => void;
  player: Player;
}

const POSITIONS: Player['position'][] = ['PG', 'SG', 'SF', 'PF', 'C', 'G', 'F', 'UTIL'];

const EditPlayerModal: React.FC<EditPlayerModalProps> = ({ isOpen, onClose, onSave, onDelete, player }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [jerseyNumber, setJerseyNumber] = useState<number | ''>('');
  const [position, setPosition] = useState<Player['position'] | ''>('');
  const [errors, setErrors] = useState<{ firstName?: string; jerseyNumber?: string }>({});

  useEffect(() => {
    if (player) {
      setFirstName(player.firstName);
      setLastName(player.lastName || '');
      setJerseyNumber(player.jerseyNumber || '');
      setPosition(player.position || '');
      setErrors({});
    }
  }, [player]);

  if (!isOpen || !player) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { firstName?: string; jerseyNumber?: string } = {};
    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    
    if (jerseyNumber && (Number(jerseyNumber) < 0 || Number(jerseyNumber) > 99)) {
        newErrors.jerseyNumber = 'Please enter a valid jersey number (0-99).';
    }

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    onSave({ 
        ...player,
        firstName: firstName.trim(), 
        lastName: lastName.trim() || undefined,
        jerseyNumber: jerseyNumber ? Number(jerseyNumber) : undefined,
        position: position || undefined,
    });
    onClose();
  };

  const inputClasses = `mt-1 block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold mb-4 text-white">Edit Player</h2>
        <form onSubmit={handleSubmit}>
           <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
                <label htmlFor="edit-firstName" className="block text-sm font-medium text-gray-200">First Name <span className="text-red-400">*</span></label>
                <input
                type="text"
                id="edit-firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={`${inputClasses} ${errors.firstName ? 'border-red-500/80' : ''}`}
                />
                {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
            </div>
            <div className="col-span-2 sm:col-span-1">
                <label htmlFor="edit-lastName" className="block text-sm font-medium text-gray-200">Last Name</label>
                <input
                type="text"
                id="edit-lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputClasses}
                />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
             <div>
                <label htmlFor="edit-jerseyNumber" className="block text-sm font-medium text-gray-200">Jersey #</label>
                <input
                type="number"
                id="edit-jerseyNumber"
                value={jerseyNumber}
                onChange={(e) => setJerseyNumber(e.target.value === '' ? '' : Number(e.target.value))}
                className={`${inputClasses} ${errors.jerseyNumber ? 'border-red-500/80' : ''}`}
                />
                {errors.jerseyNumber && <p className="text-red-400 text-xs mt-1">{errors.jerseyNumber}</p>}
            </div>
            <div>
                <label htmlFor="edit-position" className="block text-sm font-medium text-gray-200">Position</label>
                <select id="edit-position" value={position} onChange={(e) => setPosition(e.target.value as Player['position'])} className={inputClasses}>
                    <option value="" disabled>Select...</option>
                    {POSITIONS.map(pos => <option key={pos} value={pos} className="bg-gray-800">{pos}</option>)}
                </select>
            </div>
          </div>
          <div className="flex justify-between items-center mt-6">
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

export default EditPlayerModal;
