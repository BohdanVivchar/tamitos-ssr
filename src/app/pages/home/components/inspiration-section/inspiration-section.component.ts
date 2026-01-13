import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LazyBackgroundDirective } from '../../../../shared/directives/lazy-background.directive';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';
@Component({
  selector: 'ta-inspiration-section',
  imports: [ShadowContainerComponent, LazyBackgroundDirective, TranslateModule],
  templateUrl: './inspiration-section.component.html',
  styleUrl: './inspiration-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class InspirationSectionComponent {}
