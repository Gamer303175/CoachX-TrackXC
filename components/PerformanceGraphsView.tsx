import React, { useState, useMemo, useEffect } from 'react';
import { Athlete, Meet, Result } from '../types';
import { parseMarkToNumber, isRunningEvent } from '../utils/formatters';
import PerformanceChart, { ChartSeries } from './PerformanceChart';
import ChartBarIcon from './icons/ChartBarIcon';
import PlusIcon from './icons/PlusIcon';
import MinusCircleIcon from './icons/MinusCircleIcon';
import CopyIcon from './icons/CopyIcon';
import { CHART_COLORS } from '../constants';

interface PerformanceGraphsViewProps {
  athletes: Athlete[];
  results: Result[];
  meets: Meet[];
}

type Query = {
  id: string;
  athleteId: string;
  event: string;
};

const PerformanceGraphsView: React.FC<PerformanceGraphsViewProps> = ({ athletes, results, meets }) => {
  const [queries, setQueries] = useState<Query[]>([{ id: Date.now().toString(), athleteId: '', event: '' }]);
  const [newQueryIds, setNewQueryIds] = useState<Set<string>>(new Set());
  const [deletingQueryIds, setDeletingQueryIds] = useState<Set<string>>(new Set());

  const meetsMap = useMemo(() => new Map(meets.map(m => [m.id, m])), [meets]);
  const athletesMap = useMemo(() => new Map(athletes.map(a => [a.id, a])), [athletes]);

  const sortedAthletes = useMemo(() => [...athletes].sort((a, b) => 
    `${a.firstName} ${a.lastName || ''}`.localeCompare(`${b.firstName} ${b.lastName || ''}`)
  ), [athletes]);

  // Effect to clean up 'new' status after animation
  useEffect(() => {
    if (newQueryIds.size > 0) {
      const timer = setTimeout(() => setNewQueryIds(new Set()), 300);
      return () => clearTimeout(timer);
    }
  }, [newQueryIds]);

  const handleUpdateQuery = (id: string, field: 'athleteId' | 'event', value: string) => {
    setQueries(prev => prev.map(q => {
      if (q.id === id) {
        const updatedQuery = { ...q, [field]: value };
        // Reset event if athlete changes
        if (field === 'athleteId') {
          updatedQuery.event = '';
        }
        return updatedQuery;
      }
      return q;
    }));
  };

  const handleAddQuery = () => {
    if (queries.length >= CHART_COLORS.length) return;
    const newId = Date.now().toString();
    setQueries(prev => [...prev, { id: newId, athleteId: '', event: '' }]);
    setNewQueryIds(prev => new Set(prev).add(newId));
  };

  const handleDeleteQuery = (id: string) => {
    if (queries.length === 1 && queries[0].id === id) {
      // Handle deleting the last item: animate out, then animate a new one in
      setDeletingQueryIds(new Set([id]));
      setTimeout(() => {
        const newId = Date.now().toString();
        setQueries([{ id: newId, athleteId: '', event: '' }]);
        setNewQueryIds(new Set([newId]));
        setDeletingQueryIds(new Set());
      }, 300);
    } else {
      // Normal delete
      setDeletingQueryIds(prev => new Set(prev).add(id));
      setTimeout(() => {
        setQueries(prev => prev.filter(q => q.id !== id));
        setDeletingQueryIds(prev => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
      }, 300);
    }
  };
  
  const handleDuplicateQuery = (id: string) => {
    if (queries.length >= CHART_COLORS.length) return;
    const queryToDuplicate = queries.find(q => q.id === id);
    if (!queryToDuplicate) return;

    const newId = Date.now().toString();
    const newQuery = { ...queryToDuplicate, id: newId };
    const index = queries.findIndex(q => q.id === id);
    
    const newQueries = [...queries];
    newQueries.splice(index + 1, 0, newQuery);

    setQueries(newQueries);
    setNewQueryIds(prev => new Set(prev).add(newId));
  };
  
  const seriesData: ChartSeries[] = useMemo(() => {
    return queries
      .map((query, index) => {
        if (!query.athleteId || !query.event) return null;

        const athlete = athletesMap.get(query.athleteId);
        if (!athlete) return null;
        
        const data = results
          .filter(r => r.athleteId === query.athleteId && r.event === query.event)
          .map(result => {
            const meet = meetsMap.get(result.meetId);
            const numericMark = parseMarkToNumber(result.mark);
            if (!meet || numericMark === null) return null;
            return { date: new Date(meet.date), value: numericMark, originalMark: result.mark };
          })
          .filter(item => item !== null)
          .sort((a, b) => a!.date.getTime() - b!.date.getTime()) as { date: Date; value: number; originalMark: string; }[];
        
        const fullName = `${athlete.firstName} ${athlete.lastName || ''}`.trim();

        return {
          name: `${fullName} - ${query.event}`,
          data,
          color: CHART_COLORS[index % CHART_COLORS.length]
        };
      })
      .filter((item): item is ChartSeries => item !== null && item.data.length > 0);
  }, [queries, results, meetsMap, athletesMap]);
  
  const invertYAxis = useMemo(() => {
    const firstValidSeries = seriesData.find(s => s.data.length > 0);
    if (!firstValidSeries) return false;
    const eventName = firstValidSeries.name.split(' - ')[1];
    return isRunningEvent(eventName);
  }, [seriesData]);

  const selectClasses = "block w-full p-2.5 sm:text-sm rounded-md bg-black/20 border border-white/30 text-white placeholder-white/50 focus:ring-2 focus:ring-brand-secondary/50 focus:border-brand-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-white mb-6 [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Performance Graphs</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
            {queries.map((query, index) => {
                 const availableEvents = Array.from(
                    new Set(
                        results
                        .filter(r => r.athleteId === query.athleteId)
                        .map(r => r.event)
                    )
                ).sort();
                
                const queryClassName = `bg-black/20 backdrop-blur-lg border border-white/10 p-4 rounded-2xl shadow-xl
                    ${newQueryIds.has(query.id) ? 'animate-slide-in-left' : ''}
                    ${deletingQueryIds.has(query.id) ? 'animate-slide-out-right' : ''}`;


                return (
                    <div key={query.id} className={queryClassName}>
                        <div className="flex items-end gap-3">
                           <span 
                             className="w-4 h-4 rounded-full flex-shrink-0 mb-[1.125rem]" 
                             style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                           ></span>
                           <div className="flex-1 min-w-0">
                             <label htmlFor={`athlete-${query.id}`} className="text-xs font-medium text-gray-300">Athlete</label>
                             <select id={`athlete-${query.id}`} value={query.athleteId} onChange={e => handleUpdateQuery(query.id, 'athleteId', e.target.value)} className={`${selectClasses} mt-1`}>
                                 <option value="" disabled>Choose an athlete...</option>
                                 {sortedAthletes.map(a => <option key={a.id} value={a.id} className="bg-gray-800">{`${a.firstName} ${a.lastName || ''}`.trim()}</option>)}
                             </select>
                           </div>
                           <div className="flex-1 min-w-0">
                              <label htmlFor={`event-${query.id}`} className="text-xs font-medium text-gray-300">Event</label>
                              <select id={`event-${query.id}`} value={query.event} onChange={e => handleUpdateQuery(query.id, 'event', e.target.value)} className={`${selectClasses} mt-1`} disabled={!query.athleteId}>
                                  <option value="" disabled>Choose an event...</option>
                                  {availableEvents.map(e => <option key={e} value={e} className="bg-gray-800">{e}</option>)}
                              </select>
                           </div>
                           <div className="flex items-center gap-1 pb-1">
                                <button onClick={() => handleDuplicateQuery(query.id)} className="text-gray-400 hover:text-white transition-colors p-1" title="Duplicate">
                                    <CopyIcon className="h-5 w-5" />
                                </button>
                                <button onClick={() => handleDeleteQuery(query.id)} className="text-gray-400 hover:text-red-400 transition-colors p-1" title="Delete">
                                    <MinusCircleIcon className="h-6 w-6" />
                                </button>
                           </div>
                        </div>
                    </div>
                );
            })}
             {queries.length < CHART_COLORS.length && (
                <button onClick={handleAddQuery} className="w-full bg-white/5 hover:bg-white/10 border border-dashed border-white/20 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300">
                    <PlusIcon className="h-5 w-5"/>
                    Add Comparison
                </button>
             )}
        </div>
        <div className="lg:col-span-2 bg-black/20 backdrop-blur-lg border border-white/10 p-4 rounded-2xl shadow-xl min-h-[28rem] h-full">
          <div className="w-full h-full flex items-center justify-center">
            {seriesData.length > 0 ? (
              <PerformanceChart series={seriesData} invertYAxis={invertYAxis} />
            ) : (
              <div className="text-center text-gray-400">
                <ChartBarIcon className="h-16 w-16 mx-auto text-gray-500 mb-4" />
                <p>Select an athlete and event to plot their performance.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceGraphsView;