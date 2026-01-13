import { Dialog } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DonateModalComponent } from '../../../../../../shared/components/donate-modal/donate-modal.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-charity-box',
  imports: [TranslateModule],
  templateUrl: './charity-box.component.html',
  styleUrl: './charity-box.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CharityBoxComponent {
  dialog = inject(Dialog);
  openModal() {
    this.dialog.open(DonateModalComponent, {
      width: '100%',
    });
  }
}
