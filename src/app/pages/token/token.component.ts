import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { WhatIsTamiComponent } from './components/what-is-tami/what-is-tami.component';
import { TokenUtilitiesComponent } from './components/token-utilities/token-utilities.component';
import { ProductsSectionComponent } from '../home/components/products-section/products-section.component';
import { TokenomicsComponent } from './components/tokenomics/tokenomics.component';
import { RoadmapComponent } from './components/roadmap/roadmap.component';
import { FutureTamitosSectionComponent } from '../whitelist/components/future-tamitos-section/future-tamitos-section.component';
import { MapSectionComponent } from '../whitelist/components/map-section/map-section.component';
import { NotificationSectionComponent } from '../home/components/notification-section/notification-section.component';
import { JoinSectionComponent } from '../home/components/join-section/join-section.component';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-token',
  imports: [
    HeroSectionComponent,
    WhatIsTamiComponent,
    TokenUtilitiesComponent,
    ProductsSectionComponent,
    TokenomicsComponent,
    RoadmapComponent,
    FutureTamitosSectionComponent,
    MapSectionComponent,
    NotificationSectionComponent,
    JoinSectionComponent,
  ],
  templateUrl: './token.component.html',
  styleUrl: './token.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TokenComponent implements OnInit {
  metaService = inject(MetaService);

  ngOnInit() {
    this.metaService.updateMetaTags({
      title: 'TAMITOS - TAMI Token',
      description:
        'Objavte TAMI token - kryptomena Tamitos ekosystému. Získajte informácie o tokenomike, využití a budúcnosti TAMI tokenu.',
      url: 'https://tamitos.com/token',
    });
  }
}
