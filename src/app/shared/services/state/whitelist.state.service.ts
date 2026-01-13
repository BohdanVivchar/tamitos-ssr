import { inject, Injectable, signal } from '@angular/core';
import { WhitelistRequestService } from '../request/whitelist/whitelist.request.service';

@Injectable({
  providedIn: 'root',
})
export class WhitelistStateService {
  isAppliedForWhitelisting = signal(false);
  request = inject(WhitelistRequestService);

  async applyForWhitelisting(tokenId: string) {
    try {
      await this.request.applyForWhitelisting(tokenId);
      this.isAppliedForWhitelisting.set(true);
    } catch (error) {
      console.error('Error applying for whitelisting:', error);
    }
  }
}
