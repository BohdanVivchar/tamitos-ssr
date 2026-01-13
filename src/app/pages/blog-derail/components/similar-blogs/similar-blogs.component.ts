import {
  ChangeDetectionStrategy,
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  input,
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { BlogStateService } from '../../../blog/services/blog.state.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { BlogCardComponent } from '../../../../shared/components/blog-card/blog-card.component';

@Component({
  selector: 'ta-similar-blogs',
  imports: [ButtonComponent, RouterLink, BlogCardComponent],
  templateUrl: './similar-blogs.component.html',
  styleUrl: './similar-blogs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
})
export class SimilarBlogsComponent {
  blogState = inject(BlogStateService);
  slug = input<string | null>(null);

  similarBlogs = computed(() => {
    return this.blogState.relatedBlogs().filter((b) => b.slug !== this.slug());
  });
}
