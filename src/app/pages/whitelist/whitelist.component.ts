import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { JoinWhitelistSectionComponent } from './components/join-whitelist-section/join-whitelist-section.component';
import { FutureTamitosSectionComponent } from './components/future-tamitos-section/future-tamitos-section.component';
import { MapSectionComponent } from './components/map-section/map-section.component';
import { HowToGrowSectionComponent } from './components/how-to-grow-section/how-to-grow-section.component';
import { SweetToHoldSectionComponent } from './components/sweet-to-hold-section/sweet-to-hold-section.component';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-whitelist',
  imports: [
    HeroSectionComponent,
    JoinWhitelistSectionComponent,
    FutureTamitosSectionComponent,
    MapSectionComponent,
    HowToGrowSectionComponent,
    SweetToHoldSectionComponent,
  ],
  templateUrl: './whitelist.component.html',
  styleUrl: './whitelist.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class WhitelistComponent implements OnInit {
  metaService = inject(MetaService);

  ngOnInit() {
    this.metaService.updateMetaTags({
      title: 'TAMITOS - Whitelist',
      description:
        'Pripojte sa k Tamitos whitelist a buďte medzi prvými, ktorí získajú prístup k našim produktom a komunitným výhodám.',
      url: 'https://tamitos.com/whitelist',
    });
  }
}
