import { AuthAdminGuard } from './auth-admin.guard';
import { AuthMeGuard } from './auth-me.guard';
import { AuthStatusGuard } from './auth-status.guard';
import { AuthUserGuard } from './auth-user.guard';
import { AutologinGuard } from './autologin.guard';

export * from './auth-admin.guard';
export * from './auth-me.guard';
export * from './auth-status.guard';
export * from './auth-user.guard';
export * from './autologin.guard';

export const GUARDS = [
    AuthAdminGuard,
    AuthMeGuard,
    AuthStatusGuard,
    AuthUserGuard,
    AutologinGuard
];