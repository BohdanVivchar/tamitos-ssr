import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';

import { OrdinalDatePipe } from '../../pipes/CustomDatePipe';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { BlogPost } from '../../lib';

@Component({
  selector: 'ta-blog-card',
  imports: [OrdinalDatePipe, CommonModule],
  templateUrl: './blog-card.component.html',
  styleUrl: './blog-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DatePipe],
  standalone: true,
})
export class BlogCardComponent {
  @Input() blog?: BlogPost;
  router = inject(Router);
  @Input() small = false;

  goToBlog() {
    if (this.blog) {
      this.router.navigate(['/blog', this.blog.slug]);
    }
  }
}
