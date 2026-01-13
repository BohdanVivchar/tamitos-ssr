import { Inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { callHttpRequest$Response } from './request-builder';

import { getEndpointV2Name } from '../../endpoints/endpointsv2.config';
import { RequestConfig } from '../../interfaces/request-config';
import { CommonResponse } from '../../models/common-response';
import { StrictHttpResponse } from '../../models/strict-http-response';

@Injectable({
  providedIn: 'root',
})
export class RequestCallsServiceV2 {
  constructor(
    private http: HttpClient,
    @Inject('ROOT_URL_DATA') private rootUrData: string,
    @Inject('ROOT_URL_ID') private rootUrlId: string,
    @Inject('ROOT_URL_CMS') private rootUrlCMS: string
  ) {}

  callHttpRequestId(
    path: string,
    config?: RequestConfig
  ): Observable<CommonResponse<any>> {
    return callHttpRequest$Response(
      this.http,
      getEndpointV2Name(path),
      this.rootUrlId,
      config
    ).pipe(
      map(
        (r: StrictHttpResponse<CommonResponse<any>>) =>
          r.body as CommonResponse<any>
      )
    );
  }

  callHttpRequestData(
    path: string,
    config?: RequestConfig
  ): Observable<CommonResponse<any>> {
    return callHttpRequest$Response(
      this.http,
      getEndpointV2Name(path),
      this.rootUrData,
      config
    ).pipe(
      map(
        (r: StrictHttpResponse<CommonResponse<any>>) =>
          r.body as CommonResponse<any>
      )
    );
  }

  callHttpRequestCMS(
    path: string,
    config?: RequestConfig
  ): Observable<CommonResponse<any>> {
    return callHttpRequest$Response(
      this.http,
      getEndpointV2Name(path),
      this.rootUrlCMS,
      config
    ).pipe(
      map(
        (r: StrictHttpResponse<CommonResponse<any>>) =>
          r.body as CommonResponse<any>
      )
    );
  }
}
