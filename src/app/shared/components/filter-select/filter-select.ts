import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FilterOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-filter-select',
  imports: [FormsModule],
  templateUrl: './filter-select.html',
  styleUrl: './filter-select.scss',
})
export class FilterSelect {
  readonly label = input.required<string>();
  readonly options = input.required<FilterOption[]>();
  readonly value = model<string>('');
}
