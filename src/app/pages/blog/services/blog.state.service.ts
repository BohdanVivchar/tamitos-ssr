import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { finalize } from 'rxjs';
import { BlogCategory, BlogPost, BlogRequestService } from '../../../shared/lib';

@Injectable({
  providedIn: 'root',
})
export class BlogStateService {
  blogRequestService = inject(BlogRequestService);
  blogs = signal<BlogPost[] | []>([]);
  blog = signal<BlogPost | null>(null);
  relatedBlogs = signal<BlogPost[] | []>([]);
  relatedBlogMaxPages = signal<number>(1);
  relatedBlogPage = signal<number>(1);
  maxPages = signal<number>(1);
  page = signal<number>(1);
  per_page = signal<number>(8);
  categories = signal<BlogCategory[]>([]);
  categoriesStringArray = computed(() => {
    return this.categories()
      .map((category) => category.slug)
      .filter((category) => category === 'tamitos');
  });
  isLoading = signal<boolean>(false);
  filterByCategorySlug = signal<string>('');
  relatedBlogSlug = signal<string>('');

  constructor() {
    effect(() => {
      if (this.categoriesStringArray().length) {
        this.setBlogs();
      }
    });

    effect(() => {
      if (this.relatedBlogSlug()) {
        this.setRelatedBlogs();
      }
    });
  }

  setBlogCategories() {
    this.blogRequestService.getBlogCategories().subscribe((data) => {
      this.categories.set(data.data);
    });
  }

  setBlogs() {
    this.isLoading.set(true);
    this.blogRequestService
      .getBlogsDataBySlug(
        this.filterByCategorySlug() ? [this.filterByCategorySlug()] : this.categoriesStringArray(),
        this.page(),
        this.per_page(),
      )
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe((data) => {
        this.blogs.set(data.data);
        this.maxPages.set(data.meta.last_page);
      });
  }

  setBlogBySlug(slug: string) {
    this.blogRequestService.getBlogBySlug(slug).subscribe((data) => {
      this.blog.set(data.data);
      this.relatedBlogSlug.set(data.data.blog_categories[0].slug);
    });
  }

  setRelatedBlogs() {
    this.blogRequestService
      .getBlogsDataBySlug([this.relatedBlogSlug()], this.relatedBlogPage(), 3)
      .subscribe((data) => {
        this.relatedBlogs.set(data.data);
        this.relatedBlogMaxPages.set(data.meta.last_page);
      });
  }
}
