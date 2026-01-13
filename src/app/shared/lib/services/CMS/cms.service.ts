import { Injectable } from '@angular/core';
import { RequestCallsService } from '../request';
import { EP_LIST, getEndpointName } from '../../endpoints';
import { HttpRequestMethod } from '../../enums';
import { Observable } from 'rxjs';
import { CommonResponse } from '../../models';
import { MenuData } from './model/menus-model';

@Injectable({
  providedIn: 'root',
})
export class CmsService {
  constructor(private request: RequestCallsService) {}

  getMenuData(): Observable<CommonResponse<MenuData>> {
    return this.request.callHttpRequestCMS(
      getEndpointName(EP_LIST.CMS.DASHBOARD_MENU),
      {
        method: HttpRequestMethod.GET_METHOD,
      }
    );
  }
}
