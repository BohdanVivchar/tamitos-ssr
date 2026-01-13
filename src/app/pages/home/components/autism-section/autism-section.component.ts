import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';
import { LazyBackgroundDirective } from '../../../../shared/directives/lazy-background.directive';
import { map } from 'rxjs/operators';

@Component({
  selector: 'ta-autism-section',
  imports: [ShadowContainerComponent, CommonModule, LazyBackgroundDirective, TranslateModule],
  templateUrl: './autism-section.component.html',
  styleUrl: './autism-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class AutismSectionComponent {
  showMobileImage = signal(false);
  translate = inject(TranslateService);

  cards = toSignal(
    this.translate.stream('HOME.REPRESENTATION_MATTERS').pipe(
      map((description) => [
        {
          image: '/assets/images/autism/img1.png',
          color: '#48D175',
        },
        {
          image: '/assets/images/autism/img2.png',
          color: '#70C3E3',
        },
        {
          image: '/assets/images/autism/img3.png',
          color: '#C27DCB',
        },
        {
          image: '/assets/images/autism/img4.png',
          color: '#F7C81F',
        },
        {
          image: '/assets/images/autism/img5.png',
          color: '#FF6B6B',
          description: description,
        },
        {
          image: '/assets/images/autism/img6.png',
          color: '#9CC771',
        },
        {
          image: '/assets/images/autism/img7.png',
          color: '#F95F47',
        },
        {
          image: '/assets/images/autism/img8.png',
          color: '#6B6795',
        },
        {
          image: '/assets/images/autism/img9.png',
          color: '#1B9092',
        },
      ]),
    ),
    { initialValue: [] },
  );
}
