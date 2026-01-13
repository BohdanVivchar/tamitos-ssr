import { animate, style, transition, trigger } from '@angular/animations';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'ta-book-is-live-box',
  imports: [ButtonComponent],
  templateUrl: './book-is-live-box.component.html',
  styleUrl: './book-is-live-box.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  animations: [
    trigger('slideInFromLeft', [
      transition(':enter', [
        style({ transform: 'translateX(-150%)', opacity: 0 }),
        animate(
          '700ms cubic-bezier(.17,.67,.31,1.24)',
          style({ transform: 'translateX(0)', opacity: 1 }),
        ),
      ]),
    ]),
  ],
})
export class BookIsLiveBoxComponent {
  isOpen = signal(false);

  closeBox() {
    this.isOpen.set(false);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.isOpen.set(true);
    }, 500);
  }
}
