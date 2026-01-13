import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-what-is-tami',
  imports: [TranslateModule],
  templateUrl: './what-is-tami.component.html',
  styleUrl: './what-is-tami.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class WhatIsTamiComponent {}
