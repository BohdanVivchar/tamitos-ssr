import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'ta2-games-list',
  imports: [],
  templateUrl: './games-list.component.html',
  styleUrl: './games-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GamesListComponent {
  router = inject(Router);
  games = [
    {
      name: 'tamitos_puzzles',
      title: 'Tamitos Puzzles',
      src: 'assets/games/tamitos_puzzles/index.html',
      imageUrl: '/assets/images/games/cars.png',
    },
    {
      name: 'pexeso_party',
      title: 'Pexeso Party',
      src: 'assets/games/pexeso_party/index.html',
      imageUrl: '/assets/images/games/match-pairs.png',
    },
    {
      name: 'ball_juggler',
      title: 'Ball Juggler',
      src: 'assets/games/ball_juggler/index.html',
      imageUrl: '/assets/images/games/tiktak.png',
    },
    {
      name: 'tiktok',
      title: 'Tic Tac Tamito',
      src: 'assets/games/tiktok/index.html',
      imageUrl: '/assets/images/games/tiktak.png',
    },
    {
      name: 'rainbow',
      title: 'Rainbow',
      src: 'assets/games/rainbow/index.html',
      imageUrl: '/assets/images/games/match-pairs.png',
    },
  ];

  openGame(name: string) {
    this.router.navigate(['fun-and-games', name]);
  }
}
