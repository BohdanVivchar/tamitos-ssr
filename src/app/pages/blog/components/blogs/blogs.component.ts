import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BlogCardComponent } from '../../../../shared/components/blog-card/blog-card.component';
import { BlogStateService } from '../../services/blog.state.service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'ta-blogs',
  imports: [BlogCardComponent, CommonModule],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class BlogsComponent {
  blogState = inject(BlogStateService);

  nextPage() {
    if (this.blogState.page() === this.blogState.maxPages()) return;
    this.blogState.page.update((page) => page + 1);
    window.scrollTo(0, 0);
  }

  prevPage() {
    if (this.blogState.page() === 1) return;
    this.blogState.page.update((page) => page - 1);
    window.scrollTo(0, 0);
  }
}
