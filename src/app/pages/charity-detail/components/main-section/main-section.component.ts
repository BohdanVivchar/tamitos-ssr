import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { DonutChartComponent } from '../donut-graph/donut-graph.component';

@Component({
  selector: 'ta-main-section',
  imports: [CanvasJSAngularChartsModule, DonutChartComponent],
  templateUrl: './main-section.component.html',
  styleUrl: './main-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MainSectionComponent {}
