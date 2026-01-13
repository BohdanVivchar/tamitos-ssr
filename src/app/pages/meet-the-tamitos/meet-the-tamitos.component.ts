import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MapSectionComponent } from '../whitelist/components/map-section/map-section.component';
import { HowToGrowSectionComponent } from '../whitelist/components/how-to-grow-section/how-to-grow-section.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { NotificationSectionComponent } from '../home/components/notification-section/notification-section.component';
import { JoinSectionComponent } from '../home/components/join-section/join-section.component';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-meet-the-tamitos',
  imports: [
    MapSectionComponent,
    HowToGrowSectionComponent,
    HeroSectionComponent,
    NotificationSectionComponent,
    JoinSectionComponent,
  ],
  templateUrl: './meet-the-tamitos.component.html',
  styleUrl: './meet-the-tamitos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MeetTheTamitosComponent implements OnInit {
  metaService = inject(MetaService);

  ngOnInit() {
    this.metaService.updateMetaTags({
      title: 'TAMITOS - Stretni sa s Tamitos',
      description:
        'Zoznámte sa s komunitou Tamitos. Pripojte sa k nám a buďte súčasťou globálneho hnutia empatie.',
      url: 'https://tamitos.com/meet-the-tamitos',
    });
  }
}
