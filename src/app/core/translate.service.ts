import { inject, Injectable, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

export const LANGUAGES = ['en', 'sk'];
export const DEFAULT_LANGUAGE = 'sk';
export const LANGUAGES_NAMES: { [key: string]: string } = {
  en: 'English',
  sk: 'Slovenčina',
};

@Injectable({
  providedIn: 'root',
})
export class TranslateLangService {
  translate = inject(TranslateService);
  activeLang = signal<string>(DEFAULT_LANGUAGE);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    this.resolveTranslation();
  }

  switchLanguage(lang: string) {
    this.activeLang.set(lang);
    this.translate.use(lang);
    // location.reload();
  }

  resolveTranslation(): void {
    this.translate.addLangs(LANGUAGES);

    let defaultLang = DEFAULT_LANGUAGE;

    if (isPlatformBrowser(this.platformId)) {
      const browserLang = navigator.languages
        ? navigator.languages[0].split('-')[0]
        : navigator.language.split('-')[0];
      defaultLang = browserLang;
    }

    this.activeLang.set(defaultLang);
    this.translate.use(defaultLang);
    this.translate.setDefaultLang(defaultLang);
  }
}
