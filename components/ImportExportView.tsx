
import React, { useState, useMemo } from 'react';
import { Athlete, Meet, Result } from '../types';
import * as exportService from '../services/exportService';
import { parseOdfData } from '../services/importService';
import DownloadIcon from './icons/DownloadIcon';
import UploadIcon from './icons/UploadIcon';
import ImportConfirmationModal from './ImportConfirmationModal';

interface ImportExportViewProps {
  athletes: Athlete[];
  meets: Meet[];
  results: Result[];
  setAthletes: React.Dispatch<React.SetStateAction<Athlete[]>>;
  setMeets: React.Dispatch<React.SetStateAction<Meet[]>>;
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
}

type ExportType = 'all' | 'athlete' | 'meet' | 'event';

const ImportExportView: React.FC<ImportExportViewProps> = ({ athletes, meets, results, setAthletes, setMeets, setResults }) => {
  // Export State
  const [exportType, setExportType] = useState<ExportType>('all');
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('');
  const [selectedMeetId, setSelectedMeetId] = useState<string>('');
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  
  // Import State
  const [file, setFile] = useState<File | null>(null);
  const [isConfirmImportOpen, setIsConfirmImportOpen] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');

  const sortedAthletes = useMemo(() => [...athletes].sort((a, b) => 
    `${a.firstName} ${a.lastName || ''}`.localeCompare(`${b.firstName} ${b.lastName || ''}`)
  ), [athletes]);

  const sortedMeets = useMemo(() => [...meets].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [meets]);

  const uniqueEvents = useMemo(() => Array.from(new Set(results.map(r => r.event))).sort(), [results]);
  
  const isExportDisabled = () => {
    switch (exportType) {
        case 'athlete': return !selectedAthleteId;
        case 'meet': return !selectedMeetId;
        case 'event': return !selectedEvent;
        case 'all':
        default: return false;
    }
  };

  const handleExport = () => {
    if (isExportDisabled()) return;

    switch(exportType) {
        case 'all':
            exportService.exportAllData(athletes, meets, results);
            break;
        case 'athlete':
            const athlete = athletes.find(a => a.id === selectedAthleteId);
            if (athlete) {
                exportService.exportAthleteData(athlete, results, meets);
            }
            break;
        case 'meet':
            const meet = meets.find(m => m.id === selectedMeetId);
            if (meet) {
                exportService.exportMeetData(meet, results, athletes);
            }
            break;
        case 'event':
            exportService.exportEventData(selectedEvent, results, athletes, meets);
            break;
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files ? event.target.files[0] : null;
    if (selectedFile) {
      setFile(selectedFile);
      setImportError('');
      setImportSuccess('');
    }
  };

  const handleImport = (mode: 'merge' | 'replace') => {
    if (!file) {
      setImportError('No file selected.');
      return;
    }
    
    setIsConfirmImportOpen(false);
    setIsImporting(true);
    setImportError('');
    setImportSuccess('');

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const content = e.target?.result as string;
            if (!content) throw new Error("File is empty.");

            const importedData = parseOdfData(content);

            if (mode === 'replace') {
                setAthletes(importedData.athletes);
                setMeets(importedData.meets);
                setResults(importedData.results);
            } else { // merge
                const mergeById = <T extends {id: string}>(existing: T[], incoming: T[]): T[] => {
                    const existingIds = new Set(existing.map(item => item.id));
                    const newItems = incoming.filter(item => !existingIds.has(item.id));
                    return [...existing, ...newItems];
                };

                setAthletes(prev => mergeById(prev, importedData.athletes));
                setMeets(prev => mergeById(prev, importedData.meets));
                setResults(prev => mergeById(prev, importedData.results));
            }
            setImportSuccess(`Successfully imported ${importedData.athletes.length} athletes, ${importedData.meets.length} meets, and ${importedData.results.length} results.`);
        } catch (err) {
            console.error(err);
            setImportError('Failed to parse file. Please ensure it is a valid .txt export from this app.');
        } finally {
            setIsImporting(false);
            setFile(null); 
        }
    };
    reader.onerror = () => {
        setImportError('Failed to read the file.');
        setIsImporting(false);
    };
    reader.readAsText(file);
  };
  

  const selectClasses = "block w-full p-2.5 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const exportOptions: {id: ExportType, label: string}[] = [
      { id: 'all', label: 'All Data' },
      { id: 'athlete', label: 'By Athlete' },
      { id: 'meet', label: 'By Meet' },
      { id: 'event', label: 'By Event' },
  ];

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-white mb-6 [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Import / Export Data</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* IMPORT SECTION */}
        <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl flex flex-col">
            <h2 className="text-xl font-bold text-white mb-2">Import from File</h2>
            <p className="text-gray-300 mb-4 text-sm flex-grow">Import data from a `.txt` file previously exported from this app. You can choose to merge with or replace your current data.</p>
            
            <div className="mt-4">
                <label htmlFor="file-upload" className="w-full cursor-pointer bg-white/5 hover:bg-white/10 border border-dashed border-white/20 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300">
                    <UploadIcon className="h-5 w-5" />
                    <span>{file ? file.name : 'Select .txt File'}</span>
                </label>
                <input id="file-upload" type="file" accept=".txt" onChange={handleFileChange} className="hidden" />

                <button
                    onClick={() => setIsConfirmImportOpen(true)}
                    disabled={!file || isImporting}
                    className="w-full mt-4 bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 disabled:bg-white/10 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                    <UploadIcon className="h-5 w-5" />
                    {isImporting ? 'Importing...' : 'Import Data'}
                </button>
                {importSuccess && <p className="text-green-400 text-sm mt-2 text-center">{importSuccess}</p>}
                {importError && <p className="text-red-400 text-sm mt-2 text-center">{importError}</p>}
            </div>
        </div>

        {/* EXPORT SECTION */}
        <div className="space-y-8">
            <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl">
                <h2 className="text-xl font-bold text-white mb-4">Export to File</h2>
                <div className="grid grid-cols-2 gap-3">
                    {exportOptions.map(opt => (
                        <button 
                            key={opt.id}
                            onClick={() => setExportType(opt.id)}
                            className={`p-4 rounded-lg text-center font-semibold transition-all duration-200 border-2 ${exportType === opt.id ? 'bg-brand-secondary/80 border-brand-secondary text-white' : 'bg-white/5 border-transparent hover:border-white/30 text-gray-200'}`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="bg-black/20 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl">
                <div className="min-h-[60px] mb-4">
                {exportType === 'athlete' && (
                    <div>
                        <label htmlFor="athlete-select" className="block text-sm font-medium text-gray-200 mb-1">Select Athlete</label>
                        <select id="athlete-select" value={selectedAthleteId} onChange={(e) => setSelectedAthleteId(e.target.value)} className={selectClasses}>
                            <option value="" disabled>Choose an athlete...</option>
                            {sortedAthletes.map(a => <option key={a.id} value={a.id} className="bg-gray-800">{`${a.firstName} ${a.lastName || ''}`.trim()}</option>)}
                        </select>
                    </div>
                )}
                 {exportType === 'meet' && (
                    <div>
                        <label htmlFor="meet-select" className="block text-sm font-medium text-gray-200 mb-1">Select Meet</label>
                        <select id="meet-select" value={selectedMeetId} onChange={(e) => setSelectedMeetId(e.target.value)} className={selectClasses}>
                            <option value="" disabled>Choose a meet...</option>
                            {sortedMeets.map(m => <option key={m.id} value={m.id} className="bg-gray-800">{`${m.name} (${new Date(m.date).toLocaleDateString(undefined, { timeZone: 'UTC' })})`}</option>)}
                        </select>
                    </div>
                )}
                 {exportType === 'event' && (
                    <div>
                        <label htmlFor="event-select" className="block text-sm font-medium text-gray-200 mb-1">Select Event</label>
                        <select id="event-select" value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)} className={selectClasses}>
                            <option value="" disabled>Choose an event...</option>
                            {uniqueEvents.map(e => <option key={e} value={e} className="bg-gray-800">{e}</option>)}
                        </select>
                    </div>
                )}
                 {exportType === 'all' && (
                    <p className="text-gray-300">This will export all athletes, meets, and results into a single `.txt` file.</p>
                )}
                </div>
                <button
                    onClick={handleExport}
                    disabled={isExportDisabled()}
                    className="w-full bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 disabled:bg-white/10 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                    <DownloadIcon className="h-5 w-5" />
                    Export Data
                </button>
            </div>
        </div>
      </div>
    </div>
    <ImportConfirmationModal 
        isOpen={isConfirmImportOpen}
        onClose={() => setIsConfirmImportOpen(false)}
        onConfirm={handleImport}
        title="Confirm Data Import"
        message="How would you like to import the data from the selected file?"
    />
    </>
  );
};

export default ImportExportView;
