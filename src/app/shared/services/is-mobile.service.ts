// src/app/services/responsive.service.ts
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class ResponsiveService {
  private platformId = inject(PLATFORM_ID);
  private readonly MOBILE_BREAKPOINT = 758;

  // Use signal for reactive updates
  isMobile = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      // Initial check
      this.checkScreenSize();

      // Listen for window resize
      window.addEventListener('resize', () => this.checkScreenSize());
    }
  }

  private checkScreenSize(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile.set(window.innerWidth < this.MOBILE_BREAKPOINT);
    }
  }

  // Helper method to get current value
  getIsMobile(): boolean {
    return this.isMobile();
  }
}
