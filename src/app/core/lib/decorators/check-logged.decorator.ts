
import { StorageKeys } from '../enums';

export function checkLogged(): MethodDecorator {
  return function (target: any, key: string | symbol, descriptor: any) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      let result;
      if (localStorage.getItem(StorageKeys.ID_TOKEN)) {
        result = originalMethod.apply(this, args);
      } else {
        //const routingServiceInstance = DecoratorsService.getRouterService();
        //routingServiceInstance.navigate(['/login']);
      }

      return result;
    };

    return descriptor;
  };
}
