import React, { useState, useCallback, useMemo } from 'react';
import { Athlete, Result, Meet } from '../types';
import AddResultModal from './AddResultModal';
import EditResultModal from './EditResultModal';
import ConfirmationModal from './ConfirmationModal';
import { generatePerformanceSummary } from '../services/geminiService';
import PlusIcon from './icons/PlusIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import SparklesIcon from './icons/SparklesIcon';
import FirstPlaceMedalIcon from './icons/FirstPlaceMedalIcon';
import PencilIcon from './icons/PencilIcon';

interface AthleteProfileProps {
  athlete: Athlete;
  results: Result[];
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
  onBack: () => void;
  meets: Meet[];
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  onUpdateResult: (result: Result) => void;
  onDeleteResult: (resultId: string) => void;
}

const AthleteProfile: React.FC<AthleteProfileProps> = ({ athlete, results, setResults, onBack, meets, setMeets, onUpdateResult, onDeleteResult }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const [resultToEdit, setResultToEdit] = useState<Result | null>(null);
  const [resultToDelete, setResultToDelete] = useState<Result | null>(null);

  const [summary, setSummary] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  
  const meetsMap = useMemo(() => new Map(meets.map(m => [m.id, m])), [meets]);
  const fullName = `${athlete.firstName} ${athlete.lastName || ''}`.trim();

  const addResult = (result: Omit<Result, 'id'>) => {
    const newResult: Result = { 
        ...result,
        id: Date.now().toString(), 
    };
    setResults(prev => [...prev, newResult]);
  };
  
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

  const handleGenerateSummary = useCallback(async () => {
    setIsLoadingSummary(true);
    setSummary('');
    const generatedSummary = await generatePerformanceSummary(fullName, results, meets);
    setSummary(generatedSummary);
    setIsLoadingSummary(false);
  }, [fullName, results, meets]);

  const sortedResults = [...results].sort((a, b) => {
    const meetA = meetsMap.get(a.meetId);
    const meetB = meetsMap.get(b.meetId);
    if (!meetA || !meetB) return 0;
    return new Date(meetB.date).getTime() - new Date(meetA.date).getTime();
  });


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-cyan-300 font-semibold mb-4 hover:underline">
        <ChevronLeftIcon className="h-4 w-4" />
        Back to Athletes
      </button>
      
      <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl mb-6">
        <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">{fullName}</h1>
        {athlete.age && <p className="text-gray-300">Age: {athlete.age}</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-white">Results</h2>
                <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
                >
                <PlusIcon className="h-5 w-5" />
                Add Result
                </button>
            </div>
            {results.length === 0 ? (
                <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
                  <FirstPlaceMedalIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
                  <h3 className="text-xl font-semibold text-white">No Results Logged</h3>
                  <p className="text-gray-300 mt-2">Add a result to start tracking performance.</p>
                </div>
            ) : (
                <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10 overflow-auto">
                <table className="w-full text-left">
                    <thead className="bg-white/5">
                    <tr>
                        <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Meet</th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Event</th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider">Mark</th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-300 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                    {sortedResults.map(result => {
                        const meet = meetsMap.get(result.meetId);
                        if (!meet) return null;
                        return (
                        <tr key={result.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-white">{meet.name}</div>
                              <div className="text-sm text-gray-400">{new Date(meet.date).toLocaleDateString(undefined, { timeZone: 'UTC' })}</div>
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
        </div>
        
        <div className="lg:col-span-1">
            <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl sticky top-24">
                <h2 className="text-2xl font-bold text-white mb-4">Performance Summary</h2>
                <button 
                  onClick={handleGenerateSummary}
                  disabled={isLoadingSummary || results.length === 0}
                  className="w-full bg-brand-accent/80 hover:bg-brand-accent/90 text-brand-primary font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 disabled:bg-white/10 disabled:text-gray-400 disabled:cursor-not-allowed border border-brand-accent/90"
                >
                  <SparklesIcon className="h-5 w-5"/>
                  {isLoadingSummary ? 'Generating...' : 'Generate with Gemini'}
                </button>
                {results.length === 0 && <p className="text-xs text-center text-gray-400 mt-2">Add at least one result to generate a summary.</p>}
                
                {isLoadingSummary && (
                   <div className="mt-4 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-accent mx-auto"></div>
                        <p className="text-sm text-gray-300 mt-2">Analyzing performance...</p>
                   </div>
                )}

                {summary && (
                    <div className="mt-4 prose prose-sm max-w-none text-gray-200">
                        {summary.split('\n').map((line, index) => {
                            if (line.startsWith('##')) return <h2 key={index} className="text-lg font-bold mt-3 mb-1 text-white">{line.replace('## ', '')}</h2>
                            if (line.startsWith('-')) return <li key={index} className="ml-4">{line.replace('- ', '')}</li>
                            return <p key={index}>{line}</p>
                        })}
                    </div>
                )}
            </div>
        </div>
      </div>

      <AddResultModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddResult={addResult}
        meets={meets}
        setMeets={setMeets}
        fixedAthleteId={athlete.id}
      />

      {resultToEdit && (
        <EditResultModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSave={handleSaveResult}
            onDelete={() => handleDeleteClick(resultToEdit)}
            result={resultToEdit}
            meets={meets}
            athlete={athlete}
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

export default AthleteProfile;