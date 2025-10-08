
import React from 'react';

interface ImportConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (mode: 'merge' | 'replace') => void;
  title: string;
  message: string;
}

const ImportConfirmationModal: React.FC<ImportConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-[70] flex justify-center items-center p-4">
      <div className="bg-black/30 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4 text-white">{title}</h2>
        <p className="text-gray-300 mb-2">{message}</p>
        <div className="mt-4 p-4 bg-yellow-900/30 border border-yellow-500/50 rounded-lg text-sm text-yellow-200">
            <p><span className="font-bold">Merge:</span> Adds new data from the file. Existing data with the same ID will be kept as is.</p>
            <p className="mt-2"><span className="font-bold">Replace:</span> <span className="text-red-300 font-semibold">Deletes all current data</span> and replaces it with the data from the file. This action cannot be undone.</p>
        </div>
        <div className="flex flex-wrap justify-end gap-4 mt-6">
          <button 
            type="button" 
            onClick={onClose} 
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={() => onConfirm('merge')} 
            className="bg-brand-secondary/80 hover:bg-brand-secondary/90 border border-brand-secondary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Merge Data
          </button>
           <button 
            type="button" 
            onClick={() => onConfirm('replace')} 
            className="bg-brand-danger/60 hover:bg-brand-danger/80 border border-brand-danger/90 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Replace Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportConfirmationModal;
