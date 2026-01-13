import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-tale-footer-section',
  imports: [TranslateModule],
  templateUrl: './tale-footer-section.component.html',
  styleUrl: './tale-footer-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TaleFooterSectionComponent {}
