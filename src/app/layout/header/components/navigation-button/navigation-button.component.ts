import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';

@Component({
  selector: 'ta-navigation-button',
  imports: [ShadowContainerComponent, CommonModule],
  standalone: true,
  templateUrl: './navigation-button.component.html',
  styleUrl: './navigation-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationButtonComponent {
  @Input() color = '';
  @Input() imageUrl = '';
  @Input() delay = 0;
}
