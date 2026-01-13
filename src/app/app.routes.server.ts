import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Server,
  },
  {
    path: 'whitelist',
    renderMode: RenderMode.Server,
  },
  {
    path: 'o-tamitos',
    renderMode: RenderMode.Server,
  },
  {
    path: 'o-tamitos/:name',
    renderMode: RenderMode.Server,
  },
  {
    path: 'media',
    renderMode: RenderMode.Server,
  },
  {
    path: 'blog',
    renderMode: RenderMode.Server,
  },
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: 'charita',
    renderMode: RenderMode.Server,
  },
  {
    path: 'charita/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'tami-token',
    renderMode: RenderMode.Server,
  },
  {
    path: 'detska-kniha-o-autizme',
    renderMode: RenderMode.Server,
  },

  {
    path: 'fun-and-games',
    renderMode: RenderMode.Server,
  },
  {
    path: 'fun-and-games/:name',
    renderMode: RenderMode.Client,
  },
  {
    path: 'coloring-sheets',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
