import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  ViewChild,
  PLATFORM_ID,
  afterNextRender,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavigationStateService } from './services/navigation.state.service';
import { NavigationComponent } from './components/navigation/navigation.component';
import { LanguageSelectorComponent } from './components/language-selector/language-selector.component';
import { ROUTS } from '../../app.routes';

import { JoinNewsletterModalComponent } from '../../shared/components/join-newsletter-modal/join-newsletter-modal.component';
import { Dialog } from '@angular/cdk/dialog';

@Component({
  selector: 'ta-header',
  imports: [NavigationComponent, RouterLink, LanguageSelectorComponent],
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  @ViewChild('header', { static: true }) header!: ElementRef<HTMLDivElement>;

  dialog = inject(Dialog);

  private platformId = inject(PLATFORM_ID);
  private lastScrollTop = 0;
  private ticking = false;
  private resizeObserver?: ResizeObserver;
  routes = ROUTS;
  navigationState = inject(NavigationStateService);

  constructor() {
    // Use afterNextRender to ensure we're in the browser after hydration
    afterNextRender(() => {
      this.initBrowserFeatures();
    });
  }

  ngAfterViewInit(): void {
    // ngAfterViewInit runs on both server and client, so we need the check here too
    // But the main initialization happens in afterNextRender
  }

  private initBrowserFeatures(): void {
    if (!isPlatformBrowser(this.platformId) || !this.header) {
      return;
    }

    // Initialize ResizeObserver
    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = this.header.nativeElement.offsetHeight;
        document.body.style.setProperty('--header-height', `${height}px`);
      }
    });
    this.resizeObserver.observe(this.header.nativeElement);

    // Add scroll listener
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  onScroll = () => {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (!this.ticking) {
      window.requestAnimationFrame(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > this.lastScrollTop) {
          // Scrolling down - hide header
          this.header.nativeElement.style.transform = 'translateY(-100%)';
        } else {
          // Scrolling up - show header
          this.header.nativeElement.style.transform = 'translateY(0)';
        }

        this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        this.ticking = false;
      });
      this.ticking = true;
    }
  };

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Clean up ResizeObserver
      this.resizeObserver?.disconnect();

      // Remove scroll listener
      window.removeEventListener('scroll', this.onScroll);
    }
  }

  openJoinNewsletterModal() {
    this.dialog.open(JoinNewsletterModalComponent, {
      width: '100%',
    });
  }
}
