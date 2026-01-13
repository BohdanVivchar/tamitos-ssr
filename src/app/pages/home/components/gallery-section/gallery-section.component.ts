import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ResponsiveService } from '../../../../shared/services/is-mobile.service';

@Component({
  selector: 'ta-gallery-section',
  imports: [CommonModule],
  templateUrl: './gallery-section.component.html',
  styleUrl: './gallery-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GallerySectionComponent {
  private responsiveService = inject(ResponsiveService);

  // Use computed for reactive images array
  images = computed(() => {
    const isMobile = this.responsiveService.isMobile();
    return [
      {
        width: isMobile ? '12rem' : '32.9375rem',
        url: '/assets/images/gallery/Happy Mental Health GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '20rem' : '49.4375rem',
        url: '/assets/images/gallery/Money Vibes GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '12rem' : '32.9375rem',
        url: '/assets/images/gallery/Party Box GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '15rem' : '32.9375rem',
        url: '/assets/images/gallery/Stars Spiderman GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '12rem' : '32.9375rem',
        url: '/assets/images/gallery/Tired Water GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '20rem' : '49.4375rem',
        url: '/assets/images/gallery/Tired Zzz GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '12rem' : '32.9375rem',
        url: '/assets/images/gallery/Vibes Love GIF by Tamitos.gif',
      },
      {
        width: isMobile ? '12rem' : '32.9375rem',
        url: '/assets/images/gallery/Vibes Noise GIF by Tamitos.gif',
      },
    ];
  });

  duplicatedImages = computed(() => {
    const imgs = this.images();
    return [...imgs, ...imgs];
  });

  trackByFn(index: number) {
    return index;
  }

  onAnimationIteration() {
    // Optional: custom logic for each loop
  }
}
