import { Signal } from "@angular/core";
import { Observable } from "rxjs";

export interface CommonAction {
  title?: string;
  title$?: Observable<string>;
  action: () => void;
  classes?: string;
  inputClasses?: string;
  customStyle?: { [attrName: string]: string | number };
  disabled$?: Observable<boolean>;
  isHidden$?: Observable<boolean>;
  isBusy?: Signal<boolean>;
  qorpoIcon?: string;
}

export interface CommonDoubleAction {
  title: string;
  action: () => void;
  classes?: string;
  inputClasses?: string;
  customStyle?: { [attrName: string]: string | number };
  disabled$?: Observable<boolean>;
  isHidden$?: Observable<boolean>;
  isBusy?: Signal<boolean>;
  idleActionTitle?: string;
  secondAction?: CommonSecondAction;
}

export interface CommonSecondAction {
  title: string;
  icon?: string;
  materialIcon?: string;
  backgroundColor?: string;
  isBusy?: Signal<boolean>;
  action: () => void;
  idleActionTitle?: string;
  idleAction?: () => void;
}


export interface SimpleAction {
  id?: string;
  title: string;
  actionHandler: () => void;
  disabled$?: Signal<boolean>;
  class?: string;
}
