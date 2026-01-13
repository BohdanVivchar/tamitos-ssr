import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { BlogsComponent } from './components/blogs/blogs.component';
import { BlogStateService } from './services/blog.state.service';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-blog',
  imports: [HeroComponent, BlogsComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogComponent implements OnInit {
  blogState = inject(BlogStateService);
  metaService = inject(MetaService);

  ngOnInit() {
    this.blogState.setBlogCategories();
    this.metaService.updateMetaTags({
      title: 'TAMITOS - Blogy',
      description:
        'Čítajte najnovšie články a aktualizácie o hrách, technológiách a ďalších témach na Tamitos Blog.',
      keywords: 'blog, články',
      url: 'https://tamitos.com/blog',
    });
  }
}
