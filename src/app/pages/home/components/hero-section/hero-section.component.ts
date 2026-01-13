import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { CharityBoxComponent } from './components/charity-box/charity-box.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { TranslateLangService } from '../../../../core/translate.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { ShadowContainerComponent } from '../../../../shared/components/shadow-container/shadow-container.component';
import { ClientOnlyComponent } from '../../../../shared/components/client-only/client-only.component';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'ta-hero-section',
  imports: [
    ShadowContainerComponent,
    ButtonComponent,
    CharityBoxComponent,
    TranslateModule,
    CommonModule,
    ClientOnlyComponent,
  ],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HeroSectionComponent {
  translate = inject(TranslateService);
  translateState = inject(TranslateLangService);

  cards = toSignal(
    combineLatest([
      this.translate.stream('HOME.HERO_CARD_1_TITLE'),
      this.translate.stream('HOME.HERO_CARD_2_TITLE'),
      this.translate.stream('HOME.HERO_CARD_3_TITLE'),
    ]).pipe(
      map(([title1, title2, title3]) => [
        {
          text: title1,
          image: '/assets/images/hero/container-image1.png',
          color: '#69DB7C',
        },
        {
          text: title2,
          image: '/assets/images/hero/container-image2.png',
          color: '#FF6B6B',
        },
        {
          text: title3,
          image: '/assets/images/hero/container-image3.png',
          color: '#4DABF7',
        },
      ]),
    ),
    { initialValue: [] },
  );
}
