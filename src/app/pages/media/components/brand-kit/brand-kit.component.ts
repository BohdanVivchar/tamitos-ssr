import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ta-brand-kit',
  imports: [],
  templateUrl: './brand-kit.component.html',
  styleUrl: './brand-kit.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class BrandKitComponent {}
