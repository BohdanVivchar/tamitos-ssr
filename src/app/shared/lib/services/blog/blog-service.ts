import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CommonResponse } from '../../models/common-response';
import { StrictHttpResponse } from '../../models/strict-http-response';
import { RequestBuilder } from '../request';
import { BlogPostsParams } from './interfaces/blog-post-params';
import { environment } from '../../../../core';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  constructor(protected http: HttpClient) {}

  /**
   * Path part for operation getBlogPosts
   */
  static readonly GetBlogPostsPath = '/api/v1/posts';

  getBlogPosts$Response(
    params?: BlogPostsParams,
  ): Observable<StrictHttpResponse<CommonResponse<any>>> {
    const rb = new RequestBuilder(environment.blog_url, BlogService.GetBlogPostsPath, 'get');
    if (params) {
      rb.query('categories[]', params.categories, {});
      rb.query('tags[]', params.tags, {});
      rb.query('products[]', params.products, {});
      rb.query('pinned', params.pinned, { style: 'form', explode: false });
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

  getBlogPosts(params?: BlogPostsParams): Observable<CommonResponse<any>> {
    return this.getBlogPosts$Response(params).pipe(
      map((r: StrictHttpResponse<CommonResponse<any>>) => r.body as CommonResponse<any>),
    );
  }
}
