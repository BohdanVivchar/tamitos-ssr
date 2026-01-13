import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

import { ROUTE_PATHS } from '../../../../app.routes';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { LazyBackgroundDirective } from '../../../../shared/directives/lazy-background.directive';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'ta-products-section',
  imports: [CommonModule, ButtonComponent, LazyBackgroundDirective, TranslateModule],
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class ProductsSectionComponent {
  router = inject(Router);
  translate = inject(TranslateService);
  @Input() withTitle = false;

  array = Array.from({ length: 15 }, (_, i) => i + 1);

  cards = toSignal(
    combineLatest([
      this.translate.stream('HOME.PRODUCTS.CARD_1_TITLE'),
      this.translate.stream('HOME.PRODUCTS.CARD_2_TITLE'),
      this.translate.stream('HOME.PRODUCTS.CARD_3_TITLE'),
      this.translate.stream('HOME.PRODUCTS.CARD_4_TITLE'),
      this.translate.stream('HOME.COMING_SOON'),
      this.translate.stream('HOME.JOIN_NOW2'),
    ]).pipe(
      map(([title1, title2, title3, title4, comingSoon, joinNow]) => [
        {
          image: '/assets/images/products/img1.png',
          title: title1,
          bgColor: '#4DABF7',
          bgImage: '/assets/images/products/bg1.png',
          btnText: comingSoon,
        },
        {
          image: '/assets/images/products/img2.png',
          title: title2,
          bgColor: '#FF6B6B',
          bgImage: '/assets/images/products/bg2.png',
          btnText: comingSoon,
        },
        {
          image: '/assets/images/products/img6.png',
          title: title3,
          bgColor: '#69DB7C',
          bgImage: '/assets/images/products/bg3.png',
          btnText: joinNow,
          action: () => {
            this.router.navigate([ROUTE_PATHS.Tamitos]);
          },
        },
        {
          image: '/assets/images/products/img7.png',
          title: title4,
          bgColor: '#FFA94D',
          bgImage: '/assets/images/products/bg3.png',
          btnText: 'Buy now',
          action: () => {
            this.router.navigate([ROUTE_PATHS.Book]);
          },
        },
      ]),
    ),
    { initialValue: [] },
  );
}
