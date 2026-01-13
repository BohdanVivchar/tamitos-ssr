import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ta2-hero-section',
  imports: [],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HeroSectionComponent {}
