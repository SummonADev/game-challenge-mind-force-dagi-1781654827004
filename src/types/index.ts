export type GameStatus = 'IDLE' | 'MEMORIZING' | 'PLAYING' | 'SUCCESS' | 'FAILURE' | 'GAME_OVER';

export interface LevelConfig {
  gridSize: number;
  sequenceLength: number;
  flashSpeed: number;
  allowRotation: boolean;
}

export interface ScoreEntry {
  id: string;
  name: string;
  score: number;
  level: number;
  date: string;
}