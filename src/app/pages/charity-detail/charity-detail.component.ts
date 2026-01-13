import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CharityBannerComponent } from './components/charity-banner/charity-banner.component';
import { MainSectionComponent } from './components/main-section/main-section.component';

@Component({
  selector: 'ta-charity-detail',
  imports: [CharityBannerComponent, MainSectionComponent],
  templateUrl: './charity-detail.component.html',
  styleUrl: './charity-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CharityDetailComponent {}
