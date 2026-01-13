import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'ta-charity-banner',
  imports: [ButtonComponent],
  templateUrl: './charity-banner.component.html',
  styleUrl: './charity-banner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CharityBannerComponent {}
