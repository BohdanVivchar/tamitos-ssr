import { inject, Injectable } from '@angular/core';
import { RequestCallsService } from '../request';
import { HttpRequestMethod, HttpRequestParamType } from '../../enums';
import { CommonResponse } from '../../models';
import { Observable } from 'rxjs';
import { EP_LIST, getEndpointName } from '../../endpoints';
import { BlogCategory, BlogPost } from './interfaces/blog';

@Injectable({
  providedIn: 'root',
})
export class BlogRequestService {
  request = inject(RequestCallsService);

  getBlogsDataBySlug(
    slugs: string[],
    page: number,
    perPage: number
  ): Observable<CommonResponse<BlogPost[]>> {
    return this.request.callHttpRequestCMS(getEndpointName(EP_LIST.CMS.BLOGS), {
      method: HttpRequestMethod.GET_METHOD,
      params: [
        {
          key: 'filter[blog_categories.slug]',
          value: [slugs.join(',')],
          type: HttpRequestParamType.QUERY_PARAM,
        },
        {
          key: 'page',
          value: page,
          type: HttpRequestParamType.QUERY_PARAM,
        },
        {
          key: 'per_page',
          value: perPage,
          type: HttpRequestParamType.QUERY_PARAM,
        },
        {
          key: 'include',
          value: 'blog_categories',
          type: HttpRequestParamType.QUERY_PARAM,
        },
      ],
    });
  }

  getBlogCategories(): Observable<CommonResponse<BlogCategory[]>> {
    return this.request.callHttpRequestCMS(
      getEndpointName(EP_LIST.CMS.CATEGORIES),
      {
        method: HttpRequestMethod.GET_METHOD,
      }
    );
  }

  getBlogBySlug(slug: string): Observable<CommonResponse<BlogPost>> {
    return this.request.callHttpRequestCMS(getEndpointName(EP_LIST.CMS.BLOG), {
      method: HttpRequestMethod.GET_METHOD,
      params: [
        {
          key: 'slug',
          value: slug,
          type: HttpRequestParamType.PATH_PARAM,
        },
        {
          key: 'include',
          value: 'blog_categories',
          type: HttpRequestParamType.QUERY_PARAM,
        },
      ],
    });
  }
}
