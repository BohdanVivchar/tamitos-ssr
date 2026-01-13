// giphy.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GiphyService {
  private apiKey = '3ZMN0zYD84x2FAODZlwMXTbiEz6PyiLl';
  private apiUrl = 'https://api.giphy.com/v1/gifs';

  constructor(private http: HttpClient) {}

  // searchGifs(query: string, limit: number = 25): Observable<any> {
  //   const url = `${this.apiUrl}?api_key=${this.apiKey}&q=${encodeURIComponent(
  //     query
  //   )}&limit=${limit}&rating=g`;
  //   return this.http.get(url);
  // }
}
