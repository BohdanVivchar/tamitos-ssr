import { ChangeDetectionStrategy, Component, Inject, PLATFORM_ID } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { InspirationSectionComponent } from './components/inspiration-section/inspiration-section.component';
import { CuteSectionComponent } from './components/cute-section/cute-section.component';
import { GallerySectionComponent } from './components/gallery-section/gallery-section.component';
import { AutismSectionComponent } from './components/autism-section/autism-section.component';
import { FeatureSectionComponent } from './components/feature-section/feature-section.component';
import { ProductsSectionComponent } from './components/products-section/products-section.component';
import { WhatWeCreateSectionComponent } from './components/what-we-create-section/what-we-create-section.component';
import { NotificationSectionComponent } from './components/notification-section/notification-section.component';
import { JoinSectionComponent } from './components/join-section/join-section.component';
import { TokenSectionComponent } from './components/token-section/token-section.component';
import { BookIsLiveBoxComponent } from './components/book-is-live-box/book-is-live-box.component';
import { isPlatformBrowser, isPlatformServer } from '@angular/common';
import { ClientOnlyComponent } from '../../shared/components/client-only/client-only.component';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-home',
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    InspirationSectionComponent,
    CuteSectionComponent,
    GallerySectionComponent,
    AutismSectionComponent,
    FeatureSectionComponent,
    ProductsSectionComponent,
    WhatWeCreateSectionComponent,
    NotificationSectionComponent,
    JoinSectionComponent,
    TokenSectionComponent,
    BookIsLiveBoxComponent,
    ClientOnlyComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HomeComponent {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaService,
  ) {}

  ngOnInit(): void {
    if (isPlatformServer(this.platformId)) {
      console.log('HomeComponent initialized on SERVER');
    }

    if (isPlatformBrowser(this.platformId)) {
      console.log('HomeComponent initialized on BROWSER');
    }

    this.metaService.updateMetaTags({
      title: 'TAMITOS: Od ticha k symbolu',
      description: 'Globálna značka empatie zrodená z pravej lásky k dcére menom Tamia.',
      image: 'https://tamitos.com/assets/images/description.png',
      url: 'https://tamitos.com',
      type: 'website',
    });
  }
}
