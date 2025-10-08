

import React, { useState, useRef } from 'react';
import { Player, Game, PlayerStat } from '../../types';
import Dashboard from './Dashboard';
import PlayersView from './PlayersView';
import GamesView from './GamesView';
import StatsView from './StatsView';
import ChevronLeftIcon from '../icons/ChevronLeftIcon';
import XIcon from '../icons/XIcon';

export type BasketballViewType = 'dashboard' | 'players' | 'games' | 'stats';

interface BasketballViewProps {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  games: Game[];
  setGames: React.Dispatch<React.SetStateAction<Game[]>>;
  playerStats: PlayerStat[];
  setPlayerStats: React.Dispatch<React.SetStateAction<PlayerStat[]>>;
  basketballView: BasketballViewType;
  setBasketballView: (view: BasketballViewType) => void;
}

const BasketballView: React.FC<BasketballViewProps> = ({
  players, setPlayers, games, setGames, playerStats, setPlayerStats,
  basketballView, setBasketballView
}) => {
  // Animation state
  const [isNavigating, setIsNavigating] = useState(false);
  const [isNavigatingBack, setIsNavigatingBack] = useState(false);
  const [animationProps, setAnimationProps] = useState<{ rect: DOMRect; } | null>(null);
  const [cardRect, setCardRect] = useState<DOMRect | null>(null);

  const handleNavigate = (targetView: BasketballViewType, element: HTMLElement) => {
    if (isNavigating || isNavigatingBack) return;
    
    const rect = element.getBoundingClientRect();
    setAnimationProps({ rect });
    setCardRect(rect);
    setBasketballView(targetView);
    setIsNavigating(true);

    setTimeout(() => {
      setIsNavigating(false);
      setAnimationProps(null);
    }, 500);
  };
  
  const handleNavigateBack = () => {
    if (isNavigating || isNavigatingBack) return;

    if (cardRect) {
      setAnimationProps({ rect: cardRect });
      setIsNavigatingBack(true);

      setTimeout(() => {
        setIsNavigatingBack(false);
        setBasketballView('dashboard');
        setAnimationProps(null);
        setCardRect(null);
      }, 500);
    } else {
      setBasketballView('dashboard');
    }
  };

  const handleUpdatePlayer = (updatedPlayer: Player) => {
    setPlayers(prev => prev.map(p => p.id === updatedPlayer.id ? updatedPlayer : p));
  };

  const handleDeletePlayer = (playerId: string) => {
    setPlayers(prev => prev.filter(p => p.id !== playerId));
    // Also delete associated stats
    setPlayerStats(prev => prev.filter(s => s.playerId !== playerId));
  };


  const renderInternalView = () => {
    switch (basketballView) {
        case 'players':
            return <PlayersView 
                      players={players} 
                      setPlayers={setPlayers}
                      onUpdatePlayer={handleUpdatePlayer}
                      onDeletePlayer={handleDeletePlayer}
                    />;
        case 'games':
            return <GamesView />;
        case 'stats':
            return <StatsView />;
        case 'dashboard':
        default:
            return <Dashboard handleNavigate={handleNavigate} />;
    }
  };
  
  const isAnimating = isNavigating || isNavigatingBack;
  const fullScreenRect = { top: 16, left: 0, width: window.innerWidth, height: window.innerHeight - 16 };

  return (
    <div className="relative h-full">
      <div className={`${isAnimating ? 'invisible' : ''} h-full`}>
        <div className="relative max-w-7xl mx-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 h-full">
            {basketballView !== 'dashboard' && (
                <button
                    onClick={handleNavigateBack}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full text-white bg-black/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white z-20"
                    aria-label="Back to Dashboard"
                >
                    <XIcon className="h-6 w-6" />
                </button>
            )}
            {renderInternalView()}
        </div>
      </div>
      
      {isAnimating && animationProps && (
        <div
          className={`fixed bg-black/20 backdrop-blur-lg border border-white/10 z-[100] ${isNavigatingBack ? 'animate-card-collapse' : 'animate-card-expand'} overflow-hidden`}
          style={{
            '--start-top': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).top}px`,
            '--start-left': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).left}px`,
            '--start-width': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).width}px`,
            '--start-height': `${(isNavigatingBack ? fullScreenRect : animationProps.rect).height}px`,
            '--end-top': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).top}px`,
            '--end-left': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).left}px`,
            '--end-width': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).width}px`,
            '--end-height': `${(isNavigatingBack ? animationProps.rect : fullScreenRect).height}px`,
          } as React.CSSProperties}
        >
          <div style={{ animation: `${isNavigatingBack ? 'content-fade-out 0.5s' : 'content-fade-in 0.5s'} cubic-bezier(0.4, 0, 0.2, 1) forwards` }} className="h-full overflow-y-auto">
            <div className="relative max-w-7xl mx-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 h-full">
                {basketballView !== 'dashboard' && (
                     <button
                        onClick={handleNavigateBack}
                        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full text-white bg-black/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white z-20"
                        aria-label="Back to Dashboard"
                    >
                        <XIcon className="h-6 w-6" />
                    </button>
                )}
              {renderInternalView()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BasketballView;