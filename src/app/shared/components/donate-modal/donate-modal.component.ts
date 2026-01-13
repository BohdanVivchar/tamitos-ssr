import { DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '../button/button.component';

import { Router, RouterLink } from '@angular/router';
import { AddressSlicePipe } from '../../pipes/address-slice.pipe';

@Component({
  selector: 'ta-donate-modal',
  imports: [ReactiveFormsModule, ButtonComponent, AddressSlicePipe, RouterLink],
  templateUrl: './donate-modal.component.html',
  styleUrl: './donate-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class DonateModalComponent {
  dialogRef = inject<DialogRef<string>>(DialogRef<string>);
  router = inject(Router);

  donateForm = new FormGroup({
    walletAddress: new FormControl('', { validators: [Validators.required] }),
    raised: new FormControl(''),
    description: new FormControl(''),
  });

  closeModal() {
    this.dialogRef.close();
  }

  goToLink() {
    this.router.navigate(['/charity']);
    this.closeModal();
  }
}
