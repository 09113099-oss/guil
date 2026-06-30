
export enum GameType {
  SHAPE_SORTER = 'SHAPE_SORTER',
  PUZZLE = 'PUZZLE',
  SANDBOX = 'SANDBOX'
}

export interface Shape {
  id: string;
  type: 'circle' | 'square' | 'triangle' | 'star';
  color: string;
  targetX: number;
  targetY: number;
}

export interface PuzzlePiece {
  id: number;
  currentPos: number;
  correctPos: number;
  imagePart: string;
}

export interface GameState {
  currentView: 'home' | GameType;
  score: number;
  level: number;
}
