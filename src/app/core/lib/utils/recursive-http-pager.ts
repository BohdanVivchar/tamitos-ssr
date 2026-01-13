import { Observable, of } from 'rxjs';
import { catchError, concatMap, map } from 'rxjs/operators';

interface MetaMaskPayload {
  page?: number | undefined;
  address: string;
  blockchain_id: string;
  'contracts_addresses[]'?: Array<string> | undefined;
  next_page_token?: string | undefined;
  page_token?: string | undefined;
}

export interface HttpRecursiveMetamaskOptions {
  httpCall: (options: MetaMaskPayload) => Observable<any>;
}

export const recursiveMetamaskHttpRequest = (
  httpClient: (params: any) => Observable<any>,
  params: MetaMaskPayload
): Observable<any[]> => {
  return httpClient(params).pipe(
    concatMap((response) => {
      const data = response.data;
      const nextPageToken = response.meta.next_page_token;
      params.page_token = nextPageToken;

      if (nextPageToken) {
        return recursiveMetamaskHttpRequest(httpClient, params).pipe(
          map((nextData) => [...data, ...nextData])
        );
      } else {
        return of(data);
      }
    }),
    catchError((error) => {
      console.error('Error in recursiveHttpRequest: ', error);
      return of([]);
    })
  );
};
