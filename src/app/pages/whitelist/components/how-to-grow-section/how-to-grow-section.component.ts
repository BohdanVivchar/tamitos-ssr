import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-how-to-grow-section',
  imports: [TranslateModule],
  templateUrl: './how-to-grow-section.component.html',
  styleUrl: './how-to-grow-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HowToGrowSectionComponent {}
