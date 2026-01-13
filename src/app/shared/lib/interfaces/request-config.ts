import { HttpRequestMethod } from '../enums/http-request-method.enum';
import {
  HttpRequestBodyType,
  HttpRequestParamType,
} from '../enums/http-request-param-type.enum';

export interface RequestParam {
  key?: string;
  value: any;
  type: HttpRequestParamType;
  bodyType?: HttpRequestBodyType;
}

export interface RequestConfig {
  method: HttpRequestMethod;
  params?: RequestParam[];
}
