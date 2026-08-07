import { GameTitle } from './enums';

export interface GameSynopsisEntry {
  game: GameTitle;
  summary: string;
  body: string[];
  isCanonical?: boolean;
  source?: string;
}
