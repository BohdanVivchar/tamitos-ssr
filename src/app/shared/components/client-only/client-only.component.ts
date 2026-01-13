import { Component, Inject, PLATFORM_ID, Input } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'client-only',
  imports: [CommonModule],
  standalone: true,
  template: `
    <ng-container *ngIf="isBrowser">
      <ng-content></ng-content>
    </ng-container>
  `,
})
export class ClientOnlyComponent {
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
}
