import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BlogStateService } from '../../../blog/services/blog.state.service';
import { OrdinalDatePipe } from '../../../../shared/pipes/CustomDatePipe';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'ta-banner-section',
  imports: [OrdinalDatePipe],
  templateUrl: './banner-section.component.html',
  styleUrl: './banner-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DatePipe],
  standalone: true,
})
export class BannerSectionComponent {
  blog = inject(BlogStateService).blog;
}
