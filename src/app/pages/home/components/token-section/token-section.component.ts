import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'ta-token-section',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './token-section.component.html',
  styleUrl: './token-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TokenSectionComponent {}
