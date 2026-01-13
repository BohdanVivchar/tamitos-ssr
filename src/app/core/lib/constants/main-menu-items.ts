import { WritableSignal } from "@angular/core";

export interface MainMenuItem {
  name: string;
  image?: string;
  colorSource: 'fill' | 'stroke';
  linkKey?: string;
  loggedOnly?: boolean;
  action: () => void;
  children?: MainMenuItem[];
  submenuOpen?: WritableSignal<boolean>;
  hideOnDesktop?: boolean;
  linkType?: 'link' | 'routerLink'
}
