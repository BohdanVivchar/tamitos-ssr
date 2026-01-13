import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ta2-tale-of-understanding',
  imports: [],
  templateUrl: './tale-of-understanding.component.html',
  styleUrl: './tale-of-understanding.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TaleOfUnderstandingComponent {
  downloadImage(imageNumber: number) {
    const imagePath = `/assets/images/games/toa/${imageNumber}.png`;
    const fileName = `tale-of-understanding-${imageNumber}.png`;

    fetch(imagePath)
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
