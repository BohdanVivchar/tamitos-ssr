import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { BlogStateService } from '../../services/blog.state.service';
import { DatePipe } from '@angular/common';
import { OrdinalDatePipe } from '../../../../shared/pipes/CustomDatePipe';

import { Router } from '@angular/router';
import { BlogPost } from '../../../../shared/lib';

@Component({
  selector: 'ta-hero',
  imports: [OrdinalDatePipe],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DatePipe],
  standalone: true,
})
export class HeroComponent {
  blogState = inject(BlogStateService);
  blog = signal<BlogPost | null>(null);
  router = inject(Router);
  constructor() {
    effect(() => {
      const blog = this.blogState.blogs()[0];
      this.blog.set(blog);
    });
  }

  goToBlog() {
    if (this.blog()) {
      this.router.navigate(['/blog', this.blog()!.slug]);
    }
  }
}
