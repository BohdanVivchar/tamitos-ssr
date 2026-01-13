import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';

@Component({
  selector: 'ta2-hero-section',
  imports: [ShadowContainerComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HeroSectionComponent {
  translate = inject(TranslateService);
  buttons = [
    {
      name: 'All',
      href: '#tale-of-understanding',
      image: '/assets/images/tamitos/Loneliness.png',
      color: '#B197FC',
    },
    {
      name: 'Tamitos',
      href: '#tamitos',
      image: '/assets/images/tamitos/Focus.png',
      color: '#FF4400',
    },
    {
      name: 'Tale of Understanding',
      href: '#tale-of-understanding',
      image: '/assets/images/tamitos/ADHD.png',
      color: '#3A9C5B',
    },
  ];
}
