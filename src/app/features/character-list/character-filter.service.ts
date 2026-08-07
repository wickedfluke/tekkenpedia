import { Injectable, computed, inject, signal } from '@angular/core';
import { CharacterDataService } from '../../core/services/character-data.service';
import { getGameMeta } from '../../data/games.data';

@Injectable()
export class CharacterFilterService {
  private readonly characters = inject(CharacterDataService).all;

  readonly searchTerm = signal('');
  readonly debutGame = signal('');
  readonly fightingStyle = signal('');
  readonly nationality = signal('');

  readonly debutGameOptions = computed(() =>
    [...new Set(this.characters.map((c) => c.debutGame))]
      .map((game) => ({ value: game as string, label: getGameMeta(game)?.label ?? game }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  );

  readonly fightingStyleOptions = computed(() =>
    [...new Set(this.characters.flatMap((c) => c.infobox.fightingStyle))]
      .map((style) => ({ value: style as string, label: style }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  );

  readonly nationalityOptions = computed(() =>
    [...new Set(this.characters.map((c) => c.infobox.nationality))]
      .map((nat) => ({ value: nat as string, label: nat }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  );

  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const debutGame = this.debutGame();
    const style = this.fightingStyle();
    const nationality = this.nationality();

    return this.characters.filter((c) => {
      const matchesTerm =
        !term ||
        c.name.toLowerCase().includes(term) ||
        (c.aliases?.some((alias) => alias.toLowerCase().includes(term)) ?? false);
      const matchesGame = !debutGame || (c.debutGame as string) === debutGame;
      const matchesStyle = !style || (c.infobox.fightingStyle as string[]).includes(style);
      const matchesNationality = !nationality || (c.infobox.nationality as string) === nationality;

      return matchesTerm && matchesGame && matchesStyle && matchesNationality;
    });
  });
}
