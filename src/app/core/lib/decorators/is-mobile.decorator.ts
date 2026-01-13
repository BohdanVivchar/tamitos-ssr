/* eslint-disable @typescript-eslint/no-wrapper-object-types */
interface ComponentWithLifecycle {
  ngOnInit?: () => void;
  ngAfterViewInit?: () => void;
  ngOnDestroy?: () => void;
  [key: string]: any;
}

export function IsMobile() {
  return function (target: Object, propertyKey: string) {
    // Property getter
    const getter = function (this: ComponentWithLifecycle) {
      return this['_' + propertyKey];
    };

    // Property setter
    const setter = function (this: ComponentWithLifecycle, value: boolean) {
      this['_' + propertyKey] = value;
    };

    // Define property
    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true,
    });

    // Create an OnInit hook
    const originalOnInit = (target as ComponentWithLifecycle).ngOnInit;

    (target as ComponentWithLifecycle).ngOnInit = function (
      this: ComponentWithLifecycle
    ) {
      // Initialize the value
      this[propertyKey] = window.innerWidth < 640;

      // Call original ngOnInit if it exists
      if (originalOnInit) {
        originalOnInit.call(this);
      }
    };

    // Create a window resize listener
    const originalAfterViewInit = (target as ComponentWithLifecycle)
      .ngAfterViewInit;

    (target as ComponentWithLifecycle).ngAfterViewInit = function (
      this: ComponentWithLifecycle
    ) {
      // Store the handler function to be able to remove it later
      const resizeHandler = () => {
        this[propertyKey] = window.innerWidth < 640;
      };

      // Store the handler on the instance for cleanup
      this['_resizeHandler_' + propertyKey] = resizeHandler;

      // Add resize event listener
      window.addEventListener('resize', resizeHandler);

      // Call original ngAfterViewInit if it exists
      if (originalAfterViewInit) {
        originalAfterViewInit.call(this);
      }
    };

    // Create a clean-up hook
    const originalOnDestroy = (target as ComponentWithLifecycle).ngOnDestroy;

    (target as ComponentWithLifecycle).ngOnDestroy = function (
      this: ComponentWithLifecycle
    ) {
      // Remove event listeners to prevent memory leaks
      const resizeHandler = this['_resizeHandler_' + propertyKey];
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler);
      }
      // Call original ngOnDestroy if it exists
      if (originalOnDestroy) {
        originalOnDestroy.call(this);
      }
    };
  };
}
