import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { TranslateLangService } from '../../../../core/translate.service';
import { LazyBackgroundDirective } from '../../../../shared/directives/lazy-background.directive';

@Component({
  selector: 'ta-cute-section',
  imports: [LazyBackgroundDirective],
  templateUrl: './cute-section.component.html',
  styleUrl: './cute-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CuteSectionComponent {
  translate = inject(TranslateLangService);
}
