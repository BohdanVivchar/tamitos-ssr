import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { StorageManagementService } from '../services';
import { StorageKeys } from '../enums';
import { QORPO_WORLD_HOME_ROUTE } from '../constants';

@Injectable({
  providedIn: 'root',
})
export class AuthAdminGuard {
  constructor(
    private router: Router,
    private storage: StorageManagementService
  ) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const userIsAdmin = this.storage.getItem(StorageKeys.IS_ADMIN_KEY);
    if (userIsAdmin && userIsAdmin === 'oujeee') {
      return true;
    }
    this.router.navigate([`/${QORPO_WORLD_HOME_ROUTE}`]);
    return true
  }
}
