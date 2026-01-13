import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ROUTE_PATHS, ROUTS } from '../../../../app.routes';
import { NavigationStateService } from '../../services/navigation.state.service';

import { NavigationButtonComponent } from '../navigation-button/navigation-button.component';
import { filter, Subscription } from 'rxjs';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';

@Component({
  selector: 'ta-navigation',
  imports: [ShadowContainerComponent, NavigationButtonComponent, TranslateModule],
  standalone: true,
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationComponent implements OnInit, OnDestroy {
  routs = ROUTS;
  private routerSubscription!: Subscription;
  ROUT_PATHS = ROUTE_PATHS;
  router = inject(Router);
  navigationState = inject(NavigationStateService);

  ngOnInit(): void {
    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.navigationState.isOpenedNavigation.set(false);
      });
  }
  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
