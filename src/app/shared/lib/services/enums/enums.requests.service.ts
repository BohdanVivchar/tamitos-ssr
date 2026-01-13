import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EP_LIST, getEndpointName } from '../../endpoints/endpoints.config';
import { HttpRequestParamType } from '../../enums';
import { HttpRequestMethod } from '../../enums/http-request-method.enum';
import { CommonResponse } from '../../models';
import { RequestCallsService } from '../request';

@Injectable({
  providedIn: 'root',
})
export class EnumsRequestsService {
  constructor(private request: RequestCallsService) {}

  getSupportedCurrencies() {
    return this.request.callHttpRequestData(
      getEndpointName(EP_LIST.ENUMS.SUPPORTED_CURRENCIES),
      {
        method: HttpRequestMethod.GET_METHOD,
      }
    );
  }

  getSupportedChains(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.request
        .callHttpRequest('/api/v1/enums/supported-chains', {
          method: HttpRequestMethod.GET_METHOD,
        })
        .subscribe({
          next: (response) => {
            const myData = response.data;
            const formatedChains = [];
            for (const [myKey, myValue] of Object.entries(myData)) {
              const key = myKey.toString();
              let chainId, chainProdId;
              switch (key) {
                case 'ETH':
                  {
                    chainId = '0x1';
                    chainProdId = '0x1';
                  }
                  break;
                case 'POLYGON':
                  {
                    chainId = '0x13881';
                    chainProdId = '0x89';
                  }
                  break;
                case 'BNB':
                  {
                    chainId = '0x38';
                    chainProdId = '0x38';
                  }
                  break;

                default:
                  break;
              }
              formatedChains.push({
                key: key,
                value: myValue,
                id: chainId,
                prodId: chainProdId,
              });
            }
            resolve({ raw: response, formated: formatedChains });
          },
          error: (error) => {
            reject(error);
          },
        });
    });
  }

  getSupportedChains$() {
    return this.request.callHttpRequest('/api/v1/enums/supported-chains', {
      method: HttpRequestMethod.GET_METHOD,
    });
  }

  getSupportedContracts(
    platforms: string[]
  ): Observable<CommonResponse<string[]>> {
    return this.request.callHttpRequest(
      getEndpointName(EP_LIST.ENUMS.SUPPORTED_CONTRACTS),
      {
        method: HttpRequestMethod.GET_METHOD,
        params: [
          {
            key: 'platforms[]',
            value: platforms,
            type: HttpRequestParamType.QUERY_PARAM,
          },
        ],
      }
    );
  }

  getChainPriceRange(currency: string): Observable<CommonResponse<any>> {
    return this.request.callHttpRequest(
      `${getEndpointName(EP_LIST.OFFERS.PRICE_RANGE)}/${currency}`,
      {
        method: HttpRequestMethod.GET_METHOD,
      }
    );
  }
}
