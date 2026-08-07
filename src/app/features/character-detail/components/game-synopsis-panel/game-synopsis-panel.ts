import { Component, computed, effect, input, signal } from '@angular/core';
import { Character } from '../../../../models/character.model';
import { GameSynopsisEntry } from '../../../../models/game-synopsis.model';
import { GAMES } from '../../../../data/games.data';

@Component({
  selector: 'app-game-synopsis-panel',
  imports: [],
  templateUrl: './game-synopsis-panel.html',
  styleUrl: './game-synopsis-panel.scss',
})
export class GameSynopsisPanel {
  readonly character = input.required<Character>();

  private readonly selectedIndex = signal(0);

  constructor() {
    effect(() => {
      this.character();
      this.selectedIndex.set(0);
    });
  }

  protected readonly orderedSynopses = computed<GameSynopsisEntry[]>(() => {
    const synopses = this.character().synopses;
    const gameOrder = GAMES.map((g) => g.id);
    return [...synopses].sort((a, b) => gameOrder.indexOf(a.game) - gameOrder.indexOf(b.game));
  });

  protected readonly activeSynopsis = computed(() => this.orderedSynopses()[this.selectedIndex()]);

  protected gameLabel(entry: GameSynopsisEntry): string {
    return GAMES.find((g) => g.id === entry.game)?.label ?? entry.game;
  }

  protected selectTab(index: number): void {
    this.selectedIndex.set(index);
  }

  protected isActive(index: number): boolean {
    return this.selectedIndex() === index;
  }
}
