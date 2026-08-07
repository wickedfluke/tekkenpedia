import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TimelineEvent } from '../../../../models/timeline-event.model';
import { CharacterDataService } from '../../../../core/services/character-data.service';
import { getGameMeta } from '../../../../data/games.data';

@Component({
  selector: 'app-timeline-event-card',
  imports: [RouterLink],
  templateUrl: './timeline-event-card.html',
  styleUrl: './timeline-event-card.scss',
})
export class TimelineEventCard {
  private readonly characterData = inject(CharacterDataService);

  readonly event = input.required<TimelineEvent>();

  protected readonly gameLabel = computed(() => {
    const game = this.event().game;
    return game ? (getGameMeta(game)?.label ?? game) : undefined;
  });

  protected readonly relatedCharacters = computed(() =>
    this.characterData.getManyByIds(this.event().relatedCharacterIds),
  );
}
