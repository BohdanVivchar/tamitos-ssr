import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-footer',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  socials = [
    {
      link: 'https://www.tiktok.com/@mytamitos',
      name: 'tiktok',
      icon: '/assets/images/socials/tiktok.png',
    },
    {
      link: 'https://www.instagram.com/mytamitos/',
      name: 'instagram',
      icon: '/assets/images/socials/instagram.png',
    },
    {
      link: 'https://x.com/mytamitos',
      name: 'x',
      icon: '/assets/images/socials/x.png',
    },
    {
      link: 'https://www.youtube.com/@mytamitos',
      name: 'youtube',
      icon: '/assets/images/socials/youtube.png',
    },
    {
      link: 'https://t.me/TAMITOS',
      name: 'telegram',
      icon: '/assets/images/socials/telegram.png',
    },
  ];
}
