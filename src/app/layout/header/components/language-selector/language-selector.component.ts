import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LANGUAGES_NAMES, TranslateLangService } from '../../../../core/translate.service';

@Component({
  selector: 'ta-language-selector',
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class LanguageSelectorComponent {
  languagesNames = LANGUAGES_NAMES;
  isSelectorOpen = signal(false);
  translateState = inject(TranslateLangService);

  languagesArray = Object.entries(this.languagesNames).map(([symbol, name]) => ({
    name,
    symbol,
  }));

  openSelector() {
    this.isSelectorOpen.set(true);
  }

  closeSelector() {
    this.isSelectorOpen.set(false);
  }

  toggleSelector() {
    this.isSelectorOpen.update((p) => !p);
  }

  setLanguage(lang: string) {
    this.closeSelector();
    this.translateState.switchLanguage(lang);
  }
}
