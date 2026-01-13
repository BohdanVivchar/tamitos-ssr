import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-map-section',
  imports: [TranslateModule],
  templateUrl: './map-section.component.html',
  styleUrl: './map-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MapSectionComponent {}
