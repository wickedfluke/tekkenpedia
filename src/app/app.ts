import { Component } from '@angular/core';
import { WikiShell } from './core/layout/wiki-shell/wiki-shell';

@Component({
  selector: 'app-root',
  imports: [WikiShell],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
