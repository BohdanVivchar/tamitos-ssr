import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class DecoratorsService {
  private static routerService: Router | undefined = undefined;

  public constructor(service: Router) {
    DecoratorsService.routerService = service;
  }
  public static getRouterService(): Router {
    if (!DecoratorsService.routerService) {
      throw new Error('RouterService not initialized');
    }
    return DecoratorsService.routerService;
  }
}
