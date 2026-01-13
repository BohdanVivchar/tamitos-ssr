import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { CoreStorySectionComponent } from './components/core-story-section/core-story-section.component';
import { MainCharactersSectionComponent } from './components/main-characters-section/main-characters-section.component';
import { IllustratedSectionComponent } from './components/illustrated-section/illustrated-section.component';
import { QASectionComponent } from './components/qa-section/qa-section.component';
import { TaleFooterSectionComponent } from './components/tale-footer-section/tale-footer-section.component';
import { HowWeMadeTheBookSectionComponent } from './components/how-we-made-the-book-section/how-we-made-the-book-section.component';
import { MetaService } from '../../core/meta.service';
import { ClientOnlyComponent } from '../../shared/components/client-only/client-only.component';

@Component({
  selector: 'ta-book',
  imports: [
    HeroSectionComponent,
    CoreStorySectionComponent,
    MainCharactersSectionComponent,
    IllustratedSectionComponent,
    QASectionComponent,
    TaleFooterSectionComponent,
    HowWeMadeTheBookSectionComponent,
    ClientOnlyComponent,
  ],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class BookComponent implements OnInit {
  metaService = inject(MetaService);

  ngOnInit() {
    this.metaService.updateMetaTags({
      title: 'Detská knižka o autizme | Tamitos – Príbeh porozumenia',
      description:
        'Tamitos – Príbeh porozumenia je detská knižka o autizme a emóciách. Pomáha deťom pochopiť inakosť, empatiu a porozumenie.',
      url: 'https://tamitos.com/book',
    });
  }
}
