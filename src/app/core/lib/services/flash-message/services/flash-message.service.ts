import { ComponentType } from '@angular/cdk/portal';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FlashMessageHolderComponent } from '../components/flash-message-holder.component';

@Injectable({
  providedIn: 'root',
})
export class FlashMessageService {
  messageTimeout = 6000;

  private customMessageComponent?: ComponentType<any>;
  private queue: {
    title: string;
    message: string;
    type: string[];
    timeout: number;
  }[] = [];
  private isSnackBarOpen = false;

  constructor(private _snackBar: MatSnackBar) {}

  async success(
    title: string,
    message: string,
    timeout = this.messageTimeout,
    type = ['snack', 'snack-success']
  ) {
    this.queue.push({ title, message, type, timeout });
    this.checkQueue();
  }
  async warning(
    title: string,
    message: string,
    timeout = this.messageTimeout,
    type = ['snack', 'snack-warning']
  ) {
    this.queue.push({ title, message, type, timeout });
    this.checkQueue();
  }
  async error(
    title: string,
    message: string,
    timeout = this.messageTimeout,
    type = ['snack', 'snack-error']
  ) {
    this.queue.push({ title, message, type, timeout });
    this.checkQueue();
  }

  setCustomMessageComponent(customComponent: ComponentType<any>) {
    this.customMessageComponent = customComponent;
  }

  private openSnackBar(
    title: string,
    message: string,
    type: string[],
    timeout: number
  ) {
    this.isSnackBarOpen = true;
    const snackBarRef = this._snackBar.openFromComponent(
      this.customMessageComponent || FlashMessageHolderComponent,
      {
        horizontalPosition: 'end',
        verticalPosition: 'bottom',
        duration: timeout,
        data: { title, message, icon: this.getIconByType(type[1]) },
        panelClass: type,
      }
    );

    snackBarRef.afterDismissed().subscribe(() => {
      this.isSnackBarOpen = false;
      this.checkQueue();
    });
  }

  private checkQueue() {
    if (this.queue.length > 0 && !this.isSnackBarOpen) {
      const snackbar = this.queue.shift();
      if (snackbar) {
        this.openSnackBar(
          snackbar.title,
          snackbar.message,
          snackbar.type,
          snackbar.timeout
        );
      }
    }
  }

  private getIconByType(type: string) {
    switch (type) {
      case 'snack-success':
        return '/assets/images/icons/succes-square.png';
      case 'snack-warning':
        return '/assets/images/icons/warning-square.png';
      case 'snack-error':
        return '/assets/images/icons/error-square.png';
      default:
        return '/assets/images/icons/succes-square.png';
    }
  }
}
