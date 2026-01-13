import { Inject, Injectable } from '@angular/core';

import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { RequestBuilder } from './request-builder';

import {
  HttpRequestBodyType,
  HttpRequestParamType,
} from '../../enums/http-request-param-type.enum';
import { RequestConfig } from '../../interfaces/request-config';
import { CommonResponse } from '../../models/common-response';
import { StrictHttpResponse } from '../../models/strict-http-response';
import { environment } from '../../../../core';

@Injectable({
  providedIn: 'root',
})
export class RequestCallsService {
  constructor(
    private http: HttpClient,
    @Inject('ROOT_URL') private rootUrl: string,
    @Inject('ROOT_URL_DATA') private rootUrlNew: string,
    @Inject('ROOT_URL_ID') private rootUrlId: string,
    @Inject('ROOT_URL_CMS') private rootUrlCMS: string,
    @Inject('ROOT_URL_PYTHON') private rootUrlPython: string,
  ) {}

  callHttpRequest$Response(
    path: string,
    rootUrl: string,
    config?: RequestConfig,
  ): Observable<StrictHttpResponse<CommonResponse<any>>> {
    const rb = new RequestBuilder(rootUrl, path, config?.method);
    if (config?.params) {
      config.params.forEach((element) => {
        switch (element.type) {
          case HttpRequestParamType.PATH_PARAM:
            rb.path(element.key as string, element.value, {});
            break;
          case HttpRequestParamType.QUERY_PARAM:
            rb.query(element.key as string, element.value, {});
            break;
          case HttpRequestParamType.BODY_PARAM:
            rb.body(element.value, element?.bodyType ? element.bodyType : HttpRequestBodyType.JSON);
            break;
          case HttpRequestParamType.HEADER_PARAM:
            rb.header(element.key as string, element.value);
            break;

          default:
            rb.query(element.key as string, element.value, {});
            break;
        }
      });
    }

    return this.http
      .request(
        rb.build({
          responseType: 'json',
          accept: 'application/json',
        }),
      )
      .pipe(
        filter((r: any) => r instanceof HttpResponse),
        map((r: HttpResponse<any>) => {
          return r as StrictHttpResponse<CommonResponse<any>>;
        }),
      );
  }

  callHttpRequest(path: string, config?: RequestConfig): Observable<CommonResponse<any>> {
    return this.callHttpRequest$Response(path, this.rootUrl, config).pipe(
      map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>),
    );
  }

  callHttpRequestNew(path: string, config?: RequestConfig): Observable<CommonResponse<any>> {
    return this.callHttpRequest$Response(path, this.rootUrlId, config).pipe(
      map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>),
    );
  }

  callHttpRequestData(path: string, config?: RequestConfig): Observable<CommonResponse<any>> {
    return this.callHttpRequest$Response(path, this.rootUrlNew, config).pipe(
      map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>),
    );
  }

  callHttpRequestCMS(path: string, config?: RequestConfig): Observable<CommonResponse<any>> {
    return this.callHttpRequest$Response(path, this.rootUrlCMS, config).pipe(
      map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>),
    );
  }

  callHttpRequestPython(path: string, config?: RequestConfig): Observable<any> {
    return this.callHttpRequest$Response(path, this.rootUrlPython, config).pipe(
      map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>),
    );
  }

  callHttpRequestPythonAgent(path: string, config?: RequestConfig): Observable<any> {
    return this.callHttpRequest$Response(
      path,
      environment.production ? 'https://agent.taix.ai' : 'https://devagent.taix.ai',
      config,
    ).pipe(map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>));
  }

  callHttpRequestStreamers(path: string, config?: RequestConfig): Observable<any> {
    return this.callHttpRequest$Response(
      path,
      environment.production ? 'https://taixtwitch.taix.ai' : 'https://devtaixtwitch.taix.ai',
      config,
    ).pipe(map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>));
  }
}
