import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'ta-shadow-container',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './shadow-container.component.html',
  styleUrl: './shadow-container.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShadowContainerComponent {
  @Input() color = 'rgba(0, 0, 0, 1)';
  @Input() padding = '0.6875rem';
  @Input() borderRadius = '1.6687rem';
  @Input() autoHoverAnimation = false;
  @Input() delay = 0;
}
