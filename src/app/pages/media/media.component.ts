import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { MemesComponent } from './components/memes/memes.component';
import { BrandKitComponent } from './components/brand-kit/brand-kit.component';
import { GifsComponent } from './components/gifs/gifs.component';
import { MetaService } from '../../core/meta.service';

@Component({
  selector: 'ta-media',
  imports: [HeroComponent, MemesComponent, BrandKitComponent, GifsComponent],
  templateUrl: './media.component.html',
  styleUrl: './media.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class MediaComponent implements OnInit {
  metaService = inject(MetaService);

  ngOnInit() {
    this.metaService.updateMetaTags({
      title: 'TAMITOS - Médiá',
      description:
        'Preskúmajte kolekciu TAMITOS mémov, gifov a brandových súborov. Stiahnite si naše médiá a zdieľajte ich.',
      url: 'https://tamitos.com/media',
    });
  }
}
