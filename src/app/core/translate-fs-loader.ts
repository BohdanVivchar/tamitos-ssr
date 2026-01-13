import { inject } from '@angular/core';
import { makeStateKey, TransferState } from '@angular/core';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';

export class TranslateFsLoader implements TranslateLoader {
  constructor(
    private prefix: string = '/assets/i18n/',
    private suffix: string = '.json',
  ) {}

  public getTranslation(lang: string): Observable<any> {
    const path = join(process.cwd(), 'src', 'assets', 'i18n', `${lang}${this.suffix}`);

    try {
      const data = JSON.parse(readFileSync(path, 'utf8'));
      return of(data);
    } catch (error) {
      console.error(`Error loading translation file for ${lang}:`, error);
      return of({});
    }
  }
}

export function translateFsLoaderFactory() {
  return new TranslateFsLoader();
}
