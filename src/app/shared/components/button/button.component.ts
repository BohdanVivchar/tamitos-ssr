import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ClientOnlyComponent } from '../client-only/client-only.component';

type ButtonColor = 'white' | 'purple' | 'rainbow';

@Component({
  selector: 'ta-button',
  imports: [CommonModule, ClientOnlyComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class ButtonComponent {
  @Input() color: ButtonColor = 'white';
  @Input() type: 'link' | 'button' | 'download' = 'link';
  @Input() size: 'small' | 'base' | 'medium' | 'large' = 'medium';
}
