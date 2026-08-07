import { FightingStyle, GameTitle, Nationality } from './enums';
import { GameSynopsisEntry } from './game-synopsis.model';

export interface CharacterInfobox {
  fullName?: string;
  birthday?: string;
  age?: string;
  height?: string;
  weight?: string;
  bloodType?: string;
  likes?: string;
  hobby?: string;
  occupation?: string;
  nationality: Nationality;
  fightingStyle: FightingStyle[];
  stance?: string;
}

export interface Character {
  id: string;
  name: string;
  aliases?: string[];
  imageUrl?: string;
  debutGame: GameTitle;
  games: GameTitle[];
  infobox: CharacterInfobox;
  relatedCharacterIds?: string[];
  synopses: GameSynopsisEntry[];
}
