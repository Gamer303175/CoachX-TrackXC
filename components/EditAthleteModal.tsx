import React, { useState, useEffect } from 'react';
import { Athlete } from '../types';
import TrashIcon from './icons/TrashIcon';

interface EditAthleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (athlete: Athlete) => void;
  onDelete: () => void;
  athlete: Athlete;
}

const EditAthleteModal: React.FC<EditAthleteModalProps> = ({ isOpen, onClose, onSave, onDelete, athlete }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [errors, setErrors] = useState<{ firstName?: string; age?: string }>({});

  useEffect(() => {
    if (athlete) {
      setFirstName(athlete.firstName);
      setLastName(athlete.lastName || '');
      setAge(athlete.age || '');
      setErrors({});
    }
  }, [athlete]);

  if (!isOpen || !athlete) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { firstName?: string; age?: string } = {};
    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    
    if (age && (Number(age) < 1 || Number(age) > 99)) {
        newErrors.age = 'Please enter a valid age.';
    }

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    onSave({ 
        ...athlete,
        firstName: firstName.trim(), 
        lastName: lastName.trim() || undefined,
        age: age ? Number(age) : undefined,
    });
    onClose();
  };

  const inputClasses = `mt-1 block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold mb-4 text-white">Edit Athlete</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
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
           <div className="mb-4">
            <label htmlFor="edit-lastName" className="block text-sm font-medium text-gray-200">Last Name</label>
            <input
              type="text"
              id="edit-lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={inputClasses}
            />
          </div>
          <div className="mb-6">
            <label htmlFor="edit-age" className="block text-sm font-medium text-gray-200">Age</label>
            <input
              type="number"
              id="edit-age"
              value={age}
              onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
              className={`${inputClasses} ${errors.age ? 'border-red-500/80' : ''}`}
            />
             {errors.age && <p className="text-red-400 text-xs mt-1">{errors.age}</p>}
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

export default EditAthleteModal;