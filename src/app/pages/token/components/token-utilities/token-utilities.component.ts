import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-token-utilities',
  imports: [TranslateModule],
  templateUrl: './token-utilities.component.html',
  styleUrl: './token-utilities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TokenUtilitiesComponent {}
