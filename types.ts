import React from 'react';
import { LucideIcon } from 'lucide-react';

export enum ToolCategory {
  ESSENTIALS = 'Essentials',
  TEXT = 'Text',
  MATH = 'Math',
  DATE_TIME = 'Date & Time',
  DEV = 'Developer',
  RANDOM = 'Random',
  CONVERTERS = 'Converters',
  HEALTH = 'Health',
  MEDIA = 'Media',
  HARDWARE = 'Hardware',
  GAMES = 'Games',
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: ToolCategory;
  component: React.FC;
}

export type UnitType = 'length' | 'weight' | 'temperature' | 'volume' | 'speed' | 'area' | 'digital' | 'time' | 'energy' | 'pressure' | 'power' | 'angle' | 'cooking';