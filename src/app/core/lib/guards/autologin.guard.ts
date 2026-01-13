import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { StorageKeys } from '../enums';
import { StorageManagementService } from '../services';

@Injectable()
export class AutologinGuard {
  constructor(
    private router: Router,
    private storage: StorageManagementService,
  ) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    if (
      this.storage.getItem(StorageKeys.ID_TOKEN) &&
      !state.url.includes('ue_token') &&
      !this.storage.getItem(StorageKeys.SEQUENCE_WAITING)
    ) {
      this.redirectUser();
      return false;
    }
    return true;
  }

  redirectUser() {
    this.router.navigate(['/dashboard']);
  }
}
