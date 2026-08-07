import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'characters' },
  {
    path: 'characters',
    loadComponent: () =>
      import('./features/character-list/character-list').then((m) => m.CharacterList),
  },
  {
    path: 'characters/:id',
    loadComponent: () =>
      import('./features/character-detail/character-detail').then((m) => m.CharacterDetail),
  },
  {
    path: 'family-tree',
    loadComponent: () => import('./features/family-tree/family-tree').then((m) => m.FamilyTree),
  },
  {
    path: 'timeline',
    loadComponent: () => import('./features/timeline/timeline').then((m) => m.Timeline),
  },
  { path: '**', redirectTo: 'characters' },
];
