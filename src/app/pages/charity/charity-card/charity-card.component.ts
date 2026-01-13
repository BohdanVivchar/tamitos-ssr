import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ta-charity-card',
  imports: [],
  templateUrl: './charity-card.component.html',
  styleUrl: './charity-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CharityCardComponent {}
