import { Component, Inject, Optional } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBar } from '@angular/material/snack-bar';
import { HelperService } from '../..';
import { ScrollingTextCoreComponent } from './scrolling-text';

@Component({
  selector: 'qc-flash-message-holder',
  templateUrl: './flash-message-holder.component.html',
  styleUrls: ['./flash-message-holder.component.scss'],
  standalone: true,
  imports: [ScrollingTextCoreComponent],
})
export class FlashMessageHolderComponent {
  constructor(
    private snackBar: MatSnackBar,
    @Optional()
    @Inject(MAT_SNACK_BAR_DATA)
    public data: { message: string; icon: string },
    private helper: HelperService
  ) {}

  copyMessage() {
    this.helper.copyUrlLink(this.data.message);
  }

  closeSnack() {
    this.snackBar.dismiss();
  }
}
