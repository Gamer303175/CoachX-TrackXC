import React, { useState } from 'react';

interface AddMeetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMeet: (meet: { name: string; date: string; location: string }) => void;
}

const AddMeetModal: React.FC<AddMeetModalProps> = ({ isOpen, onClose, onAddMeet }) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [errors, setErrors] = useState<{ name?: string; date?: string, location?: string }>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
     const newErrors: { name?: string; date?: string, location?: string } = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!date) newErrors.date = 'Date is required';
    if (!location.trim()) newErrors.location = 'Location is required';

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    onAddMeet({ name: name.trim(), date, location: location.trim() });
    setName('');
    setDate('');
    setLocation('');
    setErrors({});
    onClose();
  };

  const inputClasses = `mt-1 block w-full p-2 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center">
      <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold mb-4 text-white">Add New Meet</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-200">Meet Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`${inputClasses} ${errors.name ? 'border-red-500/80' : ''}`}
              placeholder="e.g., State Championships"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="date" className="block text-sm font-medium text-gray-200">Date</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputClasses} ${errors.date ? 'border-red-500/80' : ''}`}
            />
             {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
          </div>
          <div className="mb-6">
            <label htmlFor="location" className="block text-sm font-medium text-gray-200">Location</label>
            <input
              type="text"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={`${inputClasses} ${errors.location ? 'border-red-500/80' : ''}`}
              placeholder="e.g., City Stadium"
            />
             {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Cancel
            </button>
            <button type="submit" className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Add Meet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMeetModal;