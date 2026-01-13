import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class NavigationStateService {
  isOpenedNavigation = signal(false);
  router = inject(Router);

  toggleNavigation() {
    this.isOpenedNavigation.update((p) => {
      const newValue = !p;

      if (newValue) {
        document.body.classList.add('no-scroll');
      } else {
        document.body.classList.remove('no-scroll');
      }

      return newValue;
    });
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
    this.isOpenedNavigation.set(false);
    document.body.classList.remove('no-scroll');
  }
}
