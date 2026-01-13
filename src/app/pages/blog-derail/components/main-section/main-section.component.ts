import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BlogStateService } from '../../../blog/services/blog.state.service';

@Component({
  selector: 'ta-main-section',
  imports: [],
  templateUrl: './main-section.component.html',
  styleUrl: './main-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MainSectionComponent {
  blog = inject(BlogStateService).blog;
}
