import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PaginationService {
  page = signal(1);
  perPage = signal(10);
  totalPages = signal(0);

  init(totalItems: number, itemsPerPage: number): void {
    this.totalPages.set(Math.ceil(totalItems / itemsPerPage));
    this.perPage.set(itemsPerPage);
    this.page.set(1);
  }

  nextPage(): void {
    if (this.page() < this.totalPages()) {
      this.page.update((value) => value + 1);
    }
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.update((value) => value - 1);
    }
  }

  setPage(page: number): void {
    if (page > 0 && page <= this.totalPages()) {
      this.page.set(page);
    }
  }

  reset(): void {
    this.page.set(1);
    this.perPage.set(10);
    this.totalPages.set(0);
  }
}
