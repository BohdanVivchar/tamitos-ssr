import { Injectable } from '@angular/core';
import { environment } from '../../../../core';

@Injectable({
  providedIn: 'root',
})
export class WhitelistRequestService {
  async applyForWhitelisting(tokenId: string) {
    const response = await fetch(
      environment.production
        ? 'https://whitelist.tamitos.com/api/v1/campaigns-whitelist/anmt/apply'
        : 'https://devwhitelist.tamitos.com/api/v1/campaigns-whitelist/anmt/apply',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: tokenId }),
      },
    );
    const data = await response.json();
    return data;
  }
}
