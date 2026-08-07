import { Injectable } from '@angular/core';
import { CHARACTERS } from '../../data/characters.data';
import { Character } from '../../models/character.model';

@Injectable({ providedIn: 'root' })
export class CharacterDataService {
  readonly all: Character[] = CHARACTERS;

  getById(id: string): Character | undefined {
    return this.all.find((c) => c.id === id);
  }

  getManyByIds(ids: string[] | undefined): Character[] {
    if (!ids?.length) {
      return [];
    }
    return ids.map((id) => this.getById(id)).filter((c): c is Character => !!c);
  }
}
