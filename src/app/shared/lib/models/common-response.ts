
export interface CommonResponse<T> {
  data: T;
  error: any;
  meta: any;
  request?: any;
}
