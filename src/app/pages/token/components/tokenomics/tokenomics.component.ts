import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'ta-tokenomics',
  imports: [],
  templateUrl: './tokenomics.component.html',
  styleUrl: './tokenomics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TokenomicsComponent {}
