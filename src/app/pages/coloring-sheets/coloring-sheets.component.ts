import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { TaleOfUnderstandingComponent } from './components/tale-of-understanding/tale-of-understanding.component';
import { CharactersComponent } from './components/characters/characters.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'ta2-coloring-sheets',
  imports: [
    HeroSectionComponent,
    TaleOfUnderstandingComponent,
    CharactersComponent,
    ButtonComponent,
  ],
  templateUrl: './coloring-sheets.component.html',
  styleUrl: './coloring-sheets.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class ColoringSheetsComponent {
  downloadAll() {
    const zipPath = '/assets/images/coloring/all_images.zip';
    const fileName = 'tamitos-coloring-sheets.zip';

    fetch(zipPath)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => console.error('Download failed:', error));
  }
}
