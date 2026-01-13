import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-feature-section',
  imports: [TranslateModule],
  templateUrl: './feature-section.component.html',
  styleUrl: './feature-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class FeatureSectionComponent {}
