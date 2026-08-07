import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Character } from '../../../../models/character.model';
import { ImgFallback } from '../../../../shared/directives/img-fallback';
import { CharacterDataService } from '../../../../core/services/character-data.service';

interface InfoboxRow {
  label: string;
  value: string;
}

@Component({
  selector: 'app-character-infobox',
  imports: [RouterLink, ImgFallback],
  templateUrl: './character-infobox.html',
  styleUrl: './character-infobox.scss',
})
export class CharacterInfobox {
  private readonly characterData = inject(CharacterDataService);

  readonly character = input.required<Character>();

  protected readonly rows = computed<InfoboxRow[]>(() => {
    const infobox = this.character().infobox;
    const entries: Array<[string, string | undefined]> = [
      ['Nome completo', infobox.fullName],
      ['Compleanno', infobox.birthday],
      ['Età', infobox.age],
      ['Altezza', infobox.height],
      ['Peso', infobox.weight],
      ['Gruppo sanguigno', infobox.bloodType],
      ['Nazionalità', infobox.nationality],
      ['Stile di combattimento', infobox.fightingStyle.join(', ')],
      ['Preferenze', infobox.likes],
      ['Hobby', infobox.hobby],
      ['Occupazione', infobox.occupation],
    ];
    return entries
      .filter((entry): entry is [string, string] => !!entry[1])
      .map(([label, value]) => ({ label, value }));
  });

  protected readonly relatedCharacters = computed(() =>
    this.characterData.getManyByIds(this.character().relatedCharacterIds),
  );
}
