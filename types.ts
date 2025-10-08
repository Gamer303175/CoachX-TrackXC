export interface Athlete {
  id: string;
  firstName: string;
  lastName?: string;
  age?: number;
}

export interface Meet {
  id: string;
  name: string;
  date: string;
  location: string;
}

export interface Result {
  id: string;
  athleteId: string;
  meetId: string;
  event: string;
  mark: string;
  notes?: string;
}

export type Theme = 'default' | 'sunrise' | 'ocean' | 'dusk';

export type UnitSystem = 'imperial' | 'metric';

// Fix: Add types for Basketball feature
export interface Player {
  id: string;
  firstName: string;
  lastName?: string;
  jerseyNumber?: number;
  position?: 'PG' | 'SG' | 'SF' | 'PF' | 'C' | 'G' | 'F' | 'UTIL';
}

export interface Game {
    id: string;
    date: string;
    opponent: string;
    ourScore?: number;
    opponentScore?: number;
}

export interface PlayerStat {
    id: string;
    playerId: string;
    gameId: string;
    points?: number;
    rebounds?: number;
    assists?: number;
    steals?: number;
    blocks?: number;
}
