import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withInMemoryScrolling, InMemoryScrollingOptions } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {
  ENVIRONMENT,
  environment,
  ROOT_URL,
  ROOT_URL_CMS,
  ROOT_URL_DATA,
  ROOT_URL_ID,
  ROOT_URL_PYTHON,
} from './core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(withEventReplay()),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      appRoutes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
    ),
    provideHttpClient(withFetch()),

    provideClientHydration(),
    provideAnimationsAsync(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: '/assets/i18n/',
        suffix: '.json',
      }),
      fallbackLang: 'en',
      lang: 'en',
    }),
    { provide: ROOT_URL, useValue: environment.api_url },
    { provide: ROOT_URL_DATA, useValue: environment.api_url_data },
    { provide: ROOT_URL_ID, useValue: environment.api_url_new },
    { provide: ENVIRONMENT, useValue: environment },
    { provide: ROOT_URL_CMS, useValue: environment.api_url_cms },
    { provide: ROOT_URL_PYTHON, useValue: '' },
  ],
};
