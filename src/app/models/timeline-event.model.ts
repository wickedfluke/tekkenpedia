import { GameTitle } from './enums';

export interface TimelineEvent {
  id: string;
  year?: string;
  game?: GameTitle;
  title: string;
  description: string;
  relatedCharacterIds?: string[];
  order: number;
}
