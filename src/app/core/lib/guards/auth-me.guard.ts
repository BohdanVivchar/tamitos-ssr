import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { StorageManagementService } from '../services';
import { StorageKeys } from '../enums';
import { User } from '../models';

@Injectable()
export class AuthMeGuard {
  constructor(
    private router: Router,
    private storage: StorageManagementService
  ) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const meData = this.storage.getComplexItem(
      StorageKeys.IDENTITY_KEY
    ) as User;
    if (meData) {
      const userId = next.queryParams['user'];
      if (meData.id === userId) return true;
    }
    this.router.navigate(['dashboard']);

    return true
  }
}
