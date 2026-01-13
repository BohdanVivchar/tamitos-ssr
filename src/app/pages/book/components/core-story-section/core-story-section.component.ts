import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-core-story-section',
  imports: [TranslateModule],
  templateUrl: './core-story-section.component.html',
  styleUrl: './core-story-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CoreStorySectionComponent {}
