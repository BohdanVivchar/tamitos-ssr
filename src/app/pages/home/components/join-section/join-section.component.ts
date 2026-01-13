import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RouterLink } from '@angular/router';

import { TranslateLangService } from '../../../../core/translate.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { LazyBackgroundDirective } from '../../../../shared/directives/lazy-background.directive';

@Component({
  selector: 'ta-join-section',
  imports: [ButtonComponent, LazyBackgroundDirective, RouterLink],
  templateUrl: './join-section.component.html',
  styleUrl: './join-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class JoinSectionComponent {
  translate = inject(TranslateLangService);
}
