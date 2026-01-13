import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-what-we-create-section',
  imports: [TranslateModule],
  templateUrl: './what-we-create-section.component.html',
  styleUrl: './what-we-create-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class WhatWeCreateSectionComponent {}
