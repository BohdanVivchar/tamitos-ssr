import { Route } from '@angular/router';

export const ROUTE_PATHS = {
  Home: '',
  Tamitos: 'o-tamitos',
  Whitelist: 'whitelist',
  Media: 'media',
  Blog: 'blog',
  Charity: 'charita',
  Token: 'tami-token',
  Book: 'detska-kniha-o-autizme',
  Games: 'fun-and-games',
  Coloring: 'coloring-sheets',
} as const;

export type RoutePaths = (typeof ROUTE_PATHS)[keyof typeof ROUTE_PATHS];

export const ROUTS: { name: string; path: RoutePaths }[] = [
  // { name: 'Home', path: ROUTE_PATHS.Home },
  { name: 'Character', path: ROUTE_PATHS.Tamitos },
  // { name: 'Whitelist', path: ROUTE_PATHS.Whitelist },
  { name: 'Media', path: ROUTE_PATHS.Media },
  { name: 'News', path: ROUTE_PATHS.Blog },
  { name: 'Charity', path: ROUTE_PATHS.Charity },
  // { name: 'Token', path: ROUTE_PATHS.Token },
  { name: 'Book', path: ROUTE_PATHS.Book },
  { name: 'Fun & Games', path: ROUTE_PATHS.Games },
  { name: 'Coloring', path: ROUTE_PATHS.Coloring },
];

// Lazy-load home module/components
export const homeRoutes: Route[] = [
  {
    path: ROUTE_PATHS.Home,
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: ROUTE_PATHS.Whitelist,
    loadComponent: () =>
      import('./pages/whitelist/whitelist.component').then((m) => m.WhitelistComponent),
  },
  {
    path: ROUTE_PATHS.Tamitos,
    loadComponent: () =>
      import('./pages/meet-the-tamitos/meet-the-tamitos.component').then(
        (m) => m.MeetTheTamitosComponent,
      ),
  },
  {
    path: `${ROUTE_PATHS.Tamitos}/:name`,
    loadComponent: () =>
      import('./pages/meet-the-tamitos-detailed/meet-the-tamitos-detailed.component').then(
        (m) => m.MeetTheTamitosDetailedComponent,
      ),
  },
  {
    path: ROUTE_PATHS.Blog,
    loadComponent: () => import('./pages/blog/blog.component').then((m) => m.BlogComponent),
  },
  {
    path: `${ROUTE_PATHS.Blog}/:slug`,
    loadComponent: () =>
      import('./pages/blog-derail/blog-derail.component').then((m) => m.BlogDerailComponent),
  },
  {
    path: ROUTE_PATHS.Media,
    loadComponent: () => import('./pages/media/media.component').then((m) => m.MediaComponent),
    data: { scrollPositionRestoration: 'disabled' },
  },
  {
    path: ROUTE_PATHS.Charity,
    loadComponent: () =>
      import('./pages/charity/charity.component').then((m) => m.CharityComponent),
  },
  {
    path: `${ROUTE_PATHS.Charity}/:id`,
    loadComponent: () =>
      import('./pages/charity-detail/charity-detail.component').then(
        (m) => m.CharityDetailComponent,
      ),
  },
  {
    path: ROUTE_PATHS.Token,
    loadComponent: () => import('./pages/token/token.component').then((m) => m.TokenComponent),
  },
  {
    path: ROUTE_PATHS.Book,
    loadComponent: () => import('./pages/book/book.component').then((m) => m.BookComponent),
  },
  {
    path: ROUTE_PATHS.Games,
    loadComponent: () => import('./pages/games/games.component').then((m) => m.GamesComponent),
  },
  {
    path: `${ROUTE_PATHS.Games}/:name`,
    loadComponent: () =>
      import('./pages/selected-game/selected-game.component').then((m) => m.SelectedGameComponent),
  },
  {
    path: ROUTE_PATHS.Coloring,
    loadComponent: () =>
      import('./pages/coloring-sheets/coloring-sheets.component').then(
        (m) => m.ColoringSheetsComponent,
      ),
    data: { scrollPositionRestoration: 'disabled' },
  },
];

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    children: homeRoutes,
  },
  { path: '**', redirectTo: ROUTE_PATHS.Home },
];
