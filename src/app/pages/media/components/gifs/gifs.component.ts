import { ChangeDetectionStrategy, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GiphyService } from '../../services/giphy.service';
import { GifCardComponent } from '../gif-card/gif-card.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'ta-gifs',
  imports: [GifCardComponent, TranslateModule],
  templateUrl: './gifs.component.html',
  styleUrl: './gifs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GifsComponent implements OnInit {
  private baseUrl = '';
  gifs = [
    {
      link: '',
      src: '/assets/gifs/All-Time-High-Coin-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Angry-Mental-Health-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Be-Nice-Good-Vibes-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Coffee-Gm-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Fire-Money-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Happy-Computer-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Happy-Fire-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Happy-Health-Care-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Happy-Joy-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Happy-Kids-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Health-Healthcare-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Locked-In-Water-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Meh-Coffee-Time-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Mental-Health-Love-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Push-It-Lets-Go-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Tired-Sleep-GIF-by-Tamitos.gif',
    },
    {
      link: '',
      src: '/assets/gifs/Weekend-Mushroom-GIF-by-Tamitos.gif',
    },
  ];

  constructor(
    private giphyService: GiphyService,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.baseUrl = window.location.origin;
      this.gifs = this.gifs.map((gif) => ({
        ...gif,
        link: `${this.baseUrl}${gif.src}`,
      }));
    }
    this.loadGifs();
  }

  loadGifs() {
    // this.giphyService.searchGifs('@Tamitos 2d').subscribe((response: any) => {
    //   this.gifs = response.data;
    // });
  }
}
