import React, { useState } from 'react';

interface AddAthleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAthlete: (athlete: { firstName: string; lastName?: string; age?: number }) => void;
}

const AddAthleteModal: React.FC<AddAthleteModalProps> = ({ isOpen, onClose, onAddAthlete }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [errors, setErrors] = useState<{ firstName?: string; age?: string }>({});

  if (!isOpen) return null;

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

    onAddAthlete({ 
        firstName: firstName.trim(), 
        ...(lastName.trim() && { lastName: lastName.trim() }),
        ...(age && { age: Number(age) })
    });
    setFirstName('');
    setLastName('');
    setAge('');
    setErrors({});
    onClose();
  };

  const inputClasses = `mt-1 block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold mb-4 text-white">Add New Athlete</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-200">First Name <span className="text-red-400">*</span></label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={`${inputClasses} ${errors.firstName ? 'border-red-500/80' : ''}`}
              placeholder="e.g., Jane"
            />
            {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
          </div>
           <div className="mb-4">
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-200">Last Name</label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={inputClasses}
              placeholder="e.g., Doe"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="age" className="block text-sm font-medium text-gray-200">Age</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
              className={`${inputClasses} ${errors.age ? 'border-red-500/80' : ''}`}
              placeholder="e.g., 17"
            />
             {errors.age && <p className="text-red-400 text-xs mt-1">{errors.age}</p>}
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Cancel
            </button>
            <button type="submit" className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Add Athlete
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAthleteModal;