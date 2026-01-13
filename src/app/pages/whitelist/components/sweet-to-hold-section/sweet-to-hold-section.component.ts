import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { LazyBackgroundDirective } from '../../../../shared/directives/lazy-background.directive';

@Component({
  selector: 'ta-sweet-to-hold-section',
  imports: [ButtonComponent, CommonModule, LazyBackgroundDirective],
  templateUrl: './sweet-to-hold-section.component.html',
  styleUrl: './sweet-to-hold-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class SweetToHoldSectionComponent {
  array = Array.from({ length: 15 }, (_, i) => i + 1);

  cards = [
    {
      image: '/assets/images/products/img4.png',
      title:
        'Get First Dibs on Special <br/>  <span class="font-secondary font-normal">Drops</span>',
      bgColor: '#4DABF7',
      bgImage: '/assets/images/products/bg1.png',
      description:
        'Tamito holders get early (and sometimes secret) access to limited physical goodies — like sensory-friendly tees, plushies, and more squishy surprises.',
    },
    {
      image: '/assets/images/products/img5.png',
      title: 'Your Tamito, <br/> Your <span class="font-secondary font-normal">Identity</span>',
      bgColor: '#FF6B6B',
      bgImage: '/assets/images/products/bg4.png',
      description:
        'Exclusive access to behind-the-scenes content, community votes, and gentle spaces designed just for holders.',
      invert: true,
    },
    {
      image: '/assets/images/products/img6.png',
      title: 'Your Tamito, <br/> Your <span class="font-secondary font-normal">Identity</span>',
      bgColor: '#69DB7C',
      description:
        'Every Tamito is a reflection of your story — use it as a digital badge, a personal comfort buddy, or just something soft to remind you you’re seen.',
      bgImage: '/assets/images/products/bg3.png',
    },
  ];
}
