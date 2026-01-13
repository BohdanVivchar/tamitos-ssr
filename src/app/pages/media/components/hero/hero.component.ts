import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';

@Component({
  selector: 'ta-hero',
  imports: [ShadowContainerComponent, CommonModule, TranslateModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HeroComponent {
  translate = inject(TranslateService);
  buttons = [
    {
      name: this.translate.instant('MEDIA.GIFS'),
      href: '#gifs',
      image: '/assets/images/tamitos/Loneliness.png',
      color: '#B197FC',
    },
    {
      name: this.translate.instant('MEDIA.MEMES'),
      href: '#memes',
      image: '/assets/images/tamitos/Focus.png',
      color: '#FF4400',
    },
    {
      name: this.translate.instant('MEDIA.DOWNLOADS'),
      href: '#downloads',
      image: '/assets/images/tamitos/ADHD.png',
      color: '#3A9C5B',
    },
  ];
}
