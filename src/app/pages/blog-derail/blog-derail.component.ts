import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BlogStateService } from '../blog/services/blog.state.service';
import { BannerSectionComponent } from './components/banner-section/banner-section.component';
import { MainSectionComponent } from './components/main-section/main-section.component';
import { SimilarBlogsComponent } from './components/similar-blogs/similar-blogs.component';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-blog-derail',
  imports: [BannerSectionComponent, MainSectionComponent, SimilarBlogsComponent],
  templateUrl: './blog-derail.component.html',
  styleUrl: './blog-derail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class BlogDerailComponent {
  router = inject(ActivatedRoute);
  blogService = inject(BlogStateService);
  metaService = inject(MetaService);
  slug: string | null = null;

  constructor() {
    effect(() => {
      const blog = this.blogService.blog();
      if (blog) {
        this.metaService.updateMetaTags({
          title: blog.title,
          description: blog.annotation || blog.title,
          image: blog.thumbnail_image?.url || 'https://tamitos.com/assets/images/description.png',
          url: `https://tamitos.com/blog/${blog.slug}`,
          type: 'article',
        });
      }
    });
  }

  ngOnInit() {
    this.router.paramMap.subscribe((params) => {
      this.slug = params.get('slug'); // Get updated slug value
      if (this.slug) {
        this.blogService.blog.set(null);
        this.blogService.setBlogBySlug(this.slug);
      }
    });
  }

  ngOnDestroy() {
    this.blogService.relatedBlogMaxPages.set(1);
    this.blogService.relatedBlogPage.set(1);
    this.blogService.relatedBlogSlug.set('');
  }

  nextPage() {
    if (this.blogService.relatedBlogPage() === this.blogService.relatedBlogMaxPages()) return;
    this.blogService.relatedBlogPage.update((page) => page + 1);
  }

  prevPage() {
    if (this.blogService.relatedBlogPage() === 1) return;
    this.blogService.relatedBlogPage.update((page) => page - 1);
  }
}
