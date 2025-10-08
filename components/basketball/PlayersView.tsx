
import React, { useState } from 'react';
import { Player } from '../../types';
import AddPlayerModal from './AddPlayerModal';
import EditPlayerModal from './EditPlayerModal';
import ConfirmationModal from '../ConfirmationModal';
import PlayerProfile from './PlayerProfile';
import PlusIcon from '../icons/PlusIcon';
import PencilIcon from '../icons/PencilIcon';
import UserGroupIcon from '../icons/UserGroupIcon';

interface PlayersViewProps {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  onUpdatePlayer: (player: Player) => void;
  onDeletePlayer: (playerId: string) => void;
}

const PlayersView: React.FC<PlayersViewProps> = ({ 
    players, setPlayers, onUpdatePlayer, onDeletePlayer 
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [playerToEdit, setPlayerToEdit] = useState<Player | null>(null);
  const [playerToDelete, setPlayerToDelete] = useState<Player | null>(null);

  const addPlayer = (playerData: Omit<Player, 'id'>) => {
    const newPlayer: Player = { 
      id: Date.now().toString(),
      ...playerData,
    };
    setPlayers(prev => [...prev, newPlayer]);
  };

  const handleEditClick = (player: Player) => {
    setPlayerToEdit(player);
    setIsEditModalOpen(true);
  };

  const handleSavePlayer = (updatedPlayer: Player) => {
    onUpdatePlayer(updatedPlayer);
    setIsEditModalOpen(false);
    setPlayerToEdit(null);
  };

  const handleDeleteClick = (player: Player) => {
    setPlayerToDelete(player);
    setIsEditModalOpen(false); // Close edit modal if open
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = () => {
    if (playerToDelete) {
      onDeletePlayer(playerToDelete.id);
      setIsConfirmModalOpen(false);
      setPlayerToDelete(null);
      if (selectedPlayer?.id === playerToDelete.id) {
        setSelectedPlayer(null);
      }
    }
  };

  if (selectedPlayer) {
    return (
      <PlayerProfile
        player={selectedPlayer}
        onBack={() => setSelectedPlayer(null)}
      />
    );
  }

  const sortedPlayers = [...players].sort((a, b) => {
    const nameA = `${a.firstName} ${a.lastName || ''}`.trim();
    const nameB = `${b.firstName} ${b.lastName || ''}`.trim();
    return nameA.localeCompare(nameB);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.4)]">Players</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-brand-primary/60 hover:bg-brand-primary/80 border border-brand-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5" />
          Add Player
        </button>
      </div>

      {players.length === 0 ? (
         <div className="text-center py-16 bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
            <UserGroupIcon className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
            <h3 className="text-xl font-semibold text-white">No Players Found</h3>
            <p className="text-gray-300 mt-2">Get started by adding your first player!</p>
         </div>
      ) : (
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10 overflow-hidden">
          <ul role="list" className="divide-y divide-white/10">
            {sortedPlayers.map((player) => {
                const fullName = `${player.firstName} ${player.lastName || ''}`.trim();
                return (
                  <li key={player.id} className="px-6 py-4 hover:bg-white/5 transition-colors duration-150">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {player.jerseyNumber && <span className="text-2xl font-bold text-gray-400 w-8 text-center">{player.jerseyNumber}</span>}
                        <div className={!player.jerseyNumber ? 'ml-12' : ''}>
                            <p className="text-lg font-medium text-brand-accent">{fullName}</p>
                            {player.position && <p className="text-sm text-gray-300">Position: {player.position}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                            onClick={() => handleEditClick(player)}
                            className="text-sm font-semibold text-gray-300 hover:text-white flex items-center gap-1"
                        >
                            <PencilIcon className="h-4 w-4" />
                            Edit
                        </button>
                        <button
                          onClick={() => setSelectedPlayer(player)}
                          className="text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                        >
                          View Profile &rarr;
                        </button>
                      </div>
                    </div>
                  </li>
                );
            })}
          </ul>
        </div>
      )}

      <AddPlayerModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddPlayer={addPlayer}
      />
      
      {playerToEdit && (
        <EditPlayerModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSavePlayer}
          onDelete={() => handleDeleteClick(playerToEdit)}
          player={playerToEdit}
        />
      )}

      {playerToDelete && (
        <ConfirmationModal
            isOpen={isConfirmModalOpen}
            onClose={() => setIsConfirmModalOpen(false)}
            onConfirm={confirmDelete}
            title="Delete Player"
            message={`Are you sure you want to delete ${playerToDelete.firstName} ${playerToDelete.lastName || ''}? All of their stats will be permanently removed.`}
        />
      )}
    </div>
  );
};

export default PlayersView;
