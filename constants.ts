import React from 'react';
import RunningPersonIcon from './components/icons/RunningPersonIcon';
import BasketballIcon from './components/icons/BasketballIcon';
import SoccerIcon from './components/icons/SoccerIcon';
import FootballIcon from './components/icons/FootballIcon';
import BaseballIcon from './components/icons/BaseballIcon';
import VolleyballIcon from './components/icons/VolleyballIcon';
import SwimmingIcon from './components/icons/SwimmingIcon';
import TennisIcon from './components/icons/TennisIcon';
import GolfIcon from './components/icons/GolfIcon';
import HockeyIcon from './components/icons/HockeyIcon';

export const TRACK_EVENTS = [
  // Sprints
  '55m',
  '60m',
  '100m',
  '200m',
  '400m',
  // Hurdles
  '55m Hurdles',
  '60m Hurdles',
  '100m Hurdles',
  '110m Hurdles',
  '300m Hurdles',
  '400m Hurdles',
  // Distance
  '800m',
  '1500m',
  '1600m',
  'Mile',
  '3000m',
  '3200m',
  '2 Mile',
  '5000m',
  '10000m',
  // Relays
  '4x100m Relay',
  '4x200m Relay',
  '4x400m Relay',
  '4x800m Relay',
  'Sprint Medley Relay',
  'Distance Medley Relay',
  // Jumps
  'High Jump',
  'Pole Vault',
  'Long Jump',
  'Triple Jump',
  // Throws
  'Shot Put',
  'Discus',
  'Javelin',
  'Hammer Throw',
  'Weight Throw'
];

export const XC_EVENTS = [
  '3k',
  '2 Mile',
  '5k',
  '6k',
  '8k',
  '10k',
];

export const RUNNING_EVENTS = [
  ...XC_EVENTS,
  '55m',
  '60m',
  '100m',
  '200m',
  '400m',
  '55m Hurdles',
  '60m Hurdles',
  '100m Hurdles',
  '110m Hurdles',
  '300m Hurdles',
  '400m Hurdles',
  '800m',
  '1500m',
  '1600m',
  'Mile',
  '3000m',
  '3200m',
  '2 Mile',
  '5000m',
  '10000m',
  '4x100m Relay',
  '4x200m Relay',
  '4x400m Relay',
  '4x800m Relay',
  'Sprint Medley Relay',
  'Distance Medley Relay',
];

export const ALL_EVENTS = [...TRACK_EVENTS, ...XC_EVENTS].sort();

export const CHART_COLORS = ['#00A3E0', '#FFD100', '#28a745', '#dc3545', '#9333ea', '#f97316', '#db2777', '#14b8a6', '#6366f1', '#d97706'];

// Fix: Add SPORTS constant for HomeView, which requires importing icon components.
export const SPORTS: { id: string; name: string; Icon: React.FC<React.SVGProps<SVGSVGElement>>; enabled: boolean; }[] = [
  { id: 'track-and-xc', name: 'Track & XC', Icon: RunningPersonIcon, enabled: true },
  { id: 'basketball', name: 'Basketball', Icon: BasketballIcon, enabled: true },
  { id: 'soccer', name: 'Soccer', Icon: SoccerIcon, enabled: false },
  { id: 'football', name: 'Football', Icon: FootballIcon, enabled: false },
  { id: 'baseball', name: 'Baseball', Icon: BaseballIcon, enabled: false },
  { id: 'volleyball', name: 'Volleyball', Icon: VolleyballIcon, enabled: false },
  { id: 'swimming', name: 'Swimming', Icon: SwimmingIcon, enabled: false },
  { id: 'tennis', name: 'Tennis', Icon: TennisIcon, enabled: false },
  { id: 'golf', name: 'Golf', Icon: GolfIcon, enabled: false },
  { id: 'hockey', name: 'Hockey', Icon: HockeyIcon, enabled: false },
];
