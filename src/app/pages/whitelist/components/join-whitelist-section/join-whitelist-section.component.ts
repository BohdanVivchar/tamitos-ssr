import { Dialog } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { WhitelistModalComponent } from '../../../../shared/components/whitelist-modal/whitelist-modal.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'ta-join-whitelist-section',
  imports: [ButtonComponent],
  templateUrl: './join-whitelist-section.component.html',
  styleUrl: './join-whitelist-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class JoinWhitelistSectionComponent {
  dialog = inject(Dialog);

  openWhiteListModal() {
    this.dialog.open<string>(WhitelistModalComponent, {
      width: '100%',
    });
  }
}
