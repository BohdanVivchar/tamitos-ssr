import {
  ChangeDetectionStrategy,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  inject,
  Inject,
  PLATFORM_ID,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-how-we-made-the-book-section',
  imports: [TranslateModule],
  templateUrl: './how-we-made-the-book-section.component.html',
  styleUrl: './how-we-made-the-book-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
})
export class HowWeMadeTheBookSectionComponent {
  @ViewChildren('videoElement') videoElements!: QueryList<ElementRef<HTMLVideoElement>>;

  platformId = inject(PLATFORM_ID);

  videos = [
    '/assets/videos/video1.mp4',
    '/assets/videos/video2.mp4',
    '/assets/videos/video3.mp4',
    '/assets/videos/video4.mp4',
    '/assets/videos/video5.mp4',
    '/assets/videos/video6.mp4',
    '/assets/videos/video7.mp4',
    '/assets/videos/video1.mp4',
    '/assets/videos/video2.mp4',
    '/assets/videos/video3.mp4',
    '/assets/videos/video4.mp4',
    '/assets/videos/video5.mp4',
    '/assets/videos/video6.mp4',
    '/assets/videos/video7.mp4',
  ];

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId) && this.videoElements) {
      this.videoElements.forEach((videoElement) => {
        const video = videoElement.nativeElement;

        // Force mute and volume to 0
        video.muted = true;
        video.volume = 0;
        video.defaultMuted = true;

        // Add event listener to ensure videos stay muted
        video.addEventListener('volumechange', () => {
          if (!video.muted || video.volume !== 0) {
            video.muted = true;
            video.volume = 0;
          }
        });

        // Handle play promise to avoid AbortError
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            // Auto-play was prevented or video was removed
            console.log('Video playback prevented:', error);
          });
        }
      });
    }
  }
}
