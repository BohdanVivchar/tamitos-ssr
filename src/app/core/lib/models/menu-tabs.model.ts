import { Observable } from "rxjs";

interface CustomStyling {
  customStyle?: { [attrName: string]: string | number };
}

export interface TopMenuRouterTab extends CustomStyling {
  title: string;
  link?: string;
  disabled?: boolean;
  readonly?: boolean;
  class?: string;
  icon?: string;
  materialIcon?: string;
}

export interface TopMenuCustomTab extends CustomStyling {
  title: string;
  action?: (() => void) | void | null;
  active$?: Observable<boolean>;
  disabled?: boolean;
  readonly?: boolean;
  class?: string;
  icon?: string;
  materialIcon?: string;
}
