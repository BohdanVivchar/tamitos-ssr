import { DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'ta2-join-newsletter-modal',
  imports: [ButtonComponent],
  templateUrl: './join-newsletter-modal.component.html',
  styleUrl: './join-newsletter-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class JoinNewsletterModalComponent {
  dialogRef = inject<DialogRef<string>>(DialogRef<string>);

  closeModal() {
    this.dialogRef.close();
  }
}
