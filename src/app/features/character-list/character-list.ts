import { Component, inject } from '@angular/core';
import { CharacterCard } from '../../shared/components/character-card/character-card';
import { SearchBar } from '../../shared/components/search-bar/search-bar';
import { FilterSelect } from '../../shared/components/filter-select/filter-select';
import { CharacterFilterService } from './character-filter.service';

@Component({
  selector: 'app-character-list',
  imports: [CharacterCard, SearchBar, FilterSelect],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss',
  providers: [CharacterFilterService],
})
export class CharacterList {
  protected readonly filters = inject(CharacterFilterService);
}
