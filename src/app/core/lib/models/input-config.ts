import { Observable } from 'rxjs';
export interface InputConfig {
  holderClasses?: string;
  innerInputClasses?: string;
  styles?: object;
  type: string;
  value?: string | number;
  value$?: Observable<string>;
  placeholder?: string;
  selectItems?: Array<any>;
  id?: string;
  event?: string;
  maxlength?: number;
  numberOnly?: boolean;
  hideArrow?: boolean;
}
