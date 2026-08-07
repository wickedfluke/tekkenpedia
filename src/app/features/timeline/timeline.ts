import { Component } from '@angular/core';
import { getSortedTimelineEvents } from '../../data/timeline.data';
import { TimelineEventCard } from './components/timeline-event-card/timeline-event-card';

@Component({
  selector: 'app-timeline',
  imports: [TimelineEventCard],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss',
})
export class Timeline {
  protected readonly events = getSortedTimelineEvents();
}
