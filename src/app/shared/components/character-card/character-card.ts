import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Character } from '../../../models/character.model';
import { ImgFallback } from '../../directives/img-fallback';
import { getGameMeta } from '../../../data/games.data';

@Component({
  selector: 'app-character-card',
  imports: [RouterLink, ImgFallback],
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
})
export class CharacterCard {
  readonly character = input.required<Character>();

  protected readonly debutLabel = computed(() => getGameMeta(this.character().debutGame)?.shortLabel ?? '');
}
