import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ta-memes',
  imports: [],
  templateUrl: './memes.component.html',
  styleUrl: './memes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MemesComponent {}
