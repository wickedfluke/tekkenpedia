import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CharacterDataService } from '../../core/services/character-data.service';
import { CharacterInfobox } from './components/character-infobox/character-infobox';
import { GameSynopsisPanel } from './components/game-synopsis-panel/game-synopsis-panel';

@Component({
  selector: 'app-character-detail',
  imports: [RouterLink, CharacterInfobox, GameSynopsisPanel],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.scss',
})
export class CharacterDetail {
  private readonly characterData = inject(CharacterDataService);

  readonly id = input.required<string>();

  protected readonly character = computed(() => this.characterData.getById(this.id()));
}
