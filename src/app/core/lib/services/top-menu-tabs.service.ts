import { Injectable } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { TopMenuCustomTab, TopMenuRouterTab } from '../models';
import { makeState } from '../utils';

@Injectable({
  providedIn: 'root',
})
export class TopMenuTabsService {
  topMenuRouterTabs = makeState<TopMenuRouterTab[]>([]);
  topMenuCustomTabs = makeState<TopMenuCustomTab[]>([]);

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        // this.clearTopMenuTabs();
      }
    });
  }

  setTopMenuRouterTabs(tabs: TopMenuRouterTab[]) {
    this.topMenuCustomTabs.set([]);
    this.topMenuRouterTabs.set(tabs);
  }

  setTopMenuCustomTabs(tabs: TopMenuCustomTab[]) {
    this.topMenuRouterTabs.set([]);
    this.topMenuCustomTabs.set(tabs);
  }

  clearTopMenuTabs() {
    this.topMenuRouterTabs.set([]);
    this.topMenuCustomTabs.set([]);
  }
}
