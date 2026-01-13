import { ComponentType } from '@angular/cdk/portal';
import { ViewContainerRef } from '@angular/core';

export class DynamicComponentRenderer<C = unknown> {
    constructor(
        private config: {
            component: ComponentType<C>;
            inputData: Partial<{ [key in keyof C]: C[keyof C] }>;
        }
    ) {}

    renderComponent(viewContainerRef: ViewContainerRef) {
        viewContainerRef.clear();

        const componentRef = viewContainerRef.createComponent(this.config.component);

        if (this.config.inputData) {
            /** extract component data by inputs */
            Object.keys(this.config.inputData).forEach((key) => {
              const value = this.config.inputData[key as keyof C];
                if (value !== undefined && value !== null) {
                  (componentRef.instance as C)[key as keyof C] = value;
                }
            });
        }

        componentRef.changeDetectorRef.detectChanges();
    }
}
