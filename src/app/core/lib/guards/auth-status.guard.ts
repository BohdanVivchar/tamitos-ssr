import { Injectable } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    CanActivateChild,
    RouterStateSnapshot,
} from '@angular/router';
import { StorageManagementService } from '../services';
import { StorageKeys } from '../enums';

/**
 * redirect to dahsboard/onboarding based on identity status
 */
@Injectable()
export class AuthStatusGuard implements CanActivateChild {
  constructor(private storage: StorageManagementService) {}

  canActivateChild(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const identity = this.storage.getComplexItem(StorageKeys.IDENTITY_KEY);
    if (identity) {
      return true;
    }
    return false;
  }
}
