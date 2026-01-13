import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { GamesListComponent } from './components/games-list/games-list.component';

@Component({
  selector: 'ta2-games',
  imports: [HeroSectionComponent, GamesListComponent],
  templateUrl: './games.component.html',
  styleUrl: './games.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GamesComponent implements OnInit {
  private meta = inject(Meta);
  private title = inject(Title);

  ngOnInit() {
    this.title.setTitle('Zábava a Hry - Tamitos');

    this.meta.updateTag({
      name: 'description',
      content: 'Hrajte vzrušujúce hry na Tamitos. Vyberte si z rôznych zábavných a pútavých hier.',
    });
    this.meta.updateTag({
      property: 'og:title',
      content: 'Zábava a Hry - Tamitos',
    });
    this.meta.updateTag({
      property: 'og:description',
      content: 'Hrajte vzrušujúce hry na Tamitos. Vyberte si z rôznych zábavných a pútavých hier.',
    });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.meta.updateTag({
      name: 'twitter:title',
      content: 'Zábava a Hry - Tamitos',
    });
    this.meta.updateTag({
      name: 'twitter:description',
      content: 'Hrajte vzrušujúce hry na Tamitos. Vyberte si z rôznych zábavných a pútavých hier.',
    });
  }
}
