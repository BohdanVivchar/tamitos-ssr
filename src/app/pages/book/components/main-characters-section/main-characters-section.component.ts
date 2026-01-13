import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MouseFlipAnimDirective } from '../../../../shared/directives/mouse-flip-anim.directive';

@Component({
  selector: 'ta-main-characters-section',
  imports: [MouseFlipAnimDirective, TranslateModule],
  templateUrl: './main-characters-section.component.html',
  styleUrl: './main-characters-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MainCharactersSectionComponent {}
