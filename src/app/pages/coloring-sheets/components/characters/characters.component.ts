import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ta2-characters',
  imports: [],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CharactersComponent {
  downloadImage(imageUrl: string) {
    const imagePath = imageUrl;
    const fileName = imageUrl.split('/').pop() || 'download.png';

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

  tamitos = [
    {
      name: 'Porozumko',
      imageUrl: '/assets/images/coloring/tamitos/1.png',
      color: '#EB97C4',
    },
    {
      name: 'Žiaľko',
      imageUrl: '/assets/images/coloring/tamitos/2.png',
      color: '#B197FC',
    },
    {
      name: 'Zvedko',
      imageUrl: '/assets/images/coloring/tamitos/3.png',
      color: '#329EB1',
    },
    {
      name: 'Flegmoš',
      imageUrl: '/assets/images/coloring/tamitos/4.png',
      color: '#8FC171',
    },
    {
      name: 'Hmatko',
      imageUrl: '/assets/images/coloring/tamitos/5.png',
      color: '#E57939',
    },
    {
      name: 'Hnevko',
      imageUrl: '/assets/images/coloring/tamitos/6.png',
      color: '#69DB7C',
    },
    {
      name: 'Hlucik',
      imageUrl: '/assets/images/coloring/tamitos/7.png',
      color: '#E69DC7',
    },
    {
      name: 'Šprintér',
      imageUrl: '/assets/images/coloring/tamitos/8.png',
      color: '#F95F47',
    },
    {
      name: 'Šikulko',
      imageUrl: '/assets/images/coloring/tamitos/9.png',
      color: '#EB97C4',
    },
  ];
}
