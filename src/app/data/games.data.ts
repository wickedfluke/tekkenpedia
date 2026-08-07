import { GameTitle } from '../models/enums';

export interface GameMeta {
  id: GameTitle;
  label: string;
  shortLabel: string;
  releaseYear: number;
}

export const GAMES: GameMeta[] = [
  { id: GameTitle.Tekken1, label: 'Tekken', shortLabel: 'T1', releaseYear: 1994 },
  { id: GameTitle.Tekken2, label: 'Tekken 2', shortLabel: 'T2', releaseYear: 1995 },
  { id: GameTitle.Tekken3, label: 'Tekken 3', shortLabel: 'T3', releaseYear: 1997 },
  { id: GameTitle.TekkenTagTournament, label: 'Tekken Tag Tournament', shortLabel: 'TTT', releaseYear: 1999 },
  { id: GameTitle.Tekken4, label: 'Tekken 4', shortLabel: 'T4', releaseYear: 2001 },
  { id: GameTitle.Tekken5, label: 'Tekken 5', shortLabel: 'T5', releaseYear: 2004 },
  { id: GameTitle.Tekken5DR, label: 'Tekken 5: Dark Resurrection', shortLabel: 'T5DR', releaseYear: 2005 },
  { id: GameTitle.Tekken6, label: 'Tekken 6', shortLabel: 'T6', releaseYear: 2007 },
  { id: GameTitle.TekkenTagTournament2, label: 'Tekken Tag Tournament 2', shortLabel: 'TTT2', releaseYear: 2011 },
  { id: GameTitle.Tekken7, label: 'Tekken 7', shortLabel: 'T7', releaseYear: 2015 },
  { id: GameTitle.Tekken8, label: 'Tekken 8', shortLabel: 'T8', releaseYear: 2024 },
];

export function getGameMeta(id: GameTitle): GameMeta | undefined {
  return GAMES.find((g) => g.id === id);
}
