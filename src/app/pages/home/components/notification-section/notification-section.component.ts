import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'ta-notification-section',
  imports: [ButtonComponent, TranslateModule],
  templateUrl: './notification-section.component.html',
  styleUrl: './notification-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class NotificationSectionComponent {}
