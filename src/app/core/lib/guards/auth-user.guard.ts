import { Injectable } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    Router,
    RouterStateSnapshot,
} from '@angular/router';
import { StorageKeys } from '../enums';
import { StorageManagementService } from '../services';
import { QORPO_WORLD_AUTH_ROUTE } from '../constants';

@Injectable()
export class AuthUserGuard {
  constructor(
    private storage: StorageManagementService,
    private router: Router
  ) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    if (this.storage.getItem(StorageKeys.ID_TOKEN)) {
      return true;
    }
    this.router.navigate([`/${QORPO_WORLD_AUTH_ROUTE}`]);
    return false;
  }
}
