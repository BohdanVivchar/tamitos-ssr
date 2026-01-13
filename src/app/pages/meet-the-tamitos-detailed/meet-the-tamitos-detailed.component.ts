import {
  ChangeDetectionStrategy,
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  inject,
  PLATFORM_ID,
  QueryList,
  signal,
  ViewChildren,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TAMITOS } from '../../data/tamitos';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ShadowContainerComponent } from '../../shared/components/shadow-container/shadow-container.component';

const STATE = {
  DEFAULT: '',
  HAT: 'hat',
  GLASSES: 'glasses',
  HAPPY: 'happy',
  SUIT: 'suit',
} as const;

@Component({
  selector: 'ta2-meet-the-tamitos-detailed',
  imports: [CommonModule, TranslateModule, ShadowContainerComponent],
  templateUrl: './meet-the-tamitos-detailed.component.html',
  styleUrl: './meet-the-tamitos-detailed.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MeetTheTamitosDetailedComponent {
  private route = inject(ActivatedRoute);

  // Get the name parameter from the URL
  private nameParam = toSignal(this.route.params.pipe(map((params) => params['name'])));

  // Find the tamitos that matches the name from URL
  selectedTamitos = computed(() => {
    const name = this.nameParam();
    if (!name) return TAMITOS[0]; // Default to first tamitos if no name

    // Find by matching the name (case-insensitive)
    // URL might be like "loneliness" and we need to match "TAMITOS.LONELINESS"
    return TAMITOS.find((t) => t.name.toLowerCase().endsWith(name.toLowerCase())) || TAMITOS[0];
  });

  data = TAMITOS;

  tamitosState = signal(0);
  tamitosImgage = computed(() => {
    const state = this.tamitosState();
    switch (state) {
      case 0:
        return this.selectedTamitos().images.default;
      case 1:
        return this.selectedTamitos().images.hat;
      case 2:
        return this.selectedTamitos().images['hat-happy'];
      case 3:
        return this.selectedTamitos().images['hat-happy-glasses'];
      case 4:
        return this.selectedTamitos().images['hat-happy-glasses-suit'];
      default:
        return this.selectedTamitos().images.default;
    }
  });

  nextState() {
    if (this.tamitosState() < 4) {
      this.tamitosState.update((s) => s + 1);
    }
  }

  prevState() {
    if (this.tamitosState() > 0) {
      this.tamitosState.update((s) => s - 1);
    }
  }

  setState(i: number) {
    this.tamitosState.set(i);
  }

  states = computed(() => {
    return [
      {
        state: STATE.DEFAULT,
        image: this.selectedTamitos().images.default,
        active: this.tamitosState() >= 0,
      },
      {
        state: STATE.HAT,
        image: '/assets/images/meet-the-tamitos/hero/hat-icon.png',
        active: this.tamitosState() >= 1,
      },
      {
        state: STATE.HAPPY,
        image: '/assets/images/meet-the-tamitos/hero/emotions-icon.png',
        active: this.tamitosState() >= 2,
      },
      {
        state: STATE.GLASSES,
        image: '/assets/images/meet-the-tamitos/hero/glasses-icon.png',
        active: this.tamitosState() >= 3,
      },
      {
        state: STATE.SUIT,
        image: '/assets/images/meet-the-tamitos/hero/suit-icon.png',
        active: this.tamitosState() >= 4,
      },
    ];
  });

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

  @ViewChildren('videoElement') videoElements!: QueryList<ElementRef<HTMLVideoElement>>;

  platformId = inject(PLATFORM_ID);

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
