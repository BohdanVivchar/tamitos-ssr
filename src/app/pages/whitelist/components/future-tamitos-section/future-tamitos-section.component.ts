import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'ta-future-tamitos-section',
  imports: [CommonModule],
  templateUrl: './future-tamitos-section.component.html',
  styleUrl: './future-tamitos-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
})
export class FutureTamitosSectionComponent {
  cards = [
    {
      name: 'Nickname',
      tag: 'x.handle',
      description: 'I don’t always have the words, but I feel safe here. That matters.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#FF6B6B',
    },
    {
      name: 'Nickname',
      tag: 'x.handle',
      description:
        'I’m autistic and I’ve never really ‘fit in’ anywhere… but this garden? It feels like it was made with me in mind.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#69DB7C',
    },
    {
      name: 'Nickname',
      tag: 'x.handle',
      description:
        'Sometimes I need breaks from loud and fast. Tamitos is the kind of gentle place where I can just be.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#FFA94D',
    },
    {
      name: 'Nickname',
      tag: 'x.handle',
      description: 'I don’t always have the words, but I feel safe here. That matters.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#4DABF7',
    },
    {
      name: 'Nickname',
      tag: 'x.handle',
      description: 'I don’t always have the words, but I feel safe here. That matters.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#69DB7C',
    },
    {
      name: 'Nickname',
      tag: 'x.handle',
      description: 'I don’t always have the words, but I feel safe here. That matters.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#4DABF7',
    },
    {
      name: 'Nickname',
      tag: 'x.handle',
      description: 'I don’t always have the words, but I feel safe here. That matters.',
      image: '/assets/images/whitelist-page/future-tamitos/avatar.png',
      color: '#69DB7C',
    },
  ];

  reversedCards = this.cards.slice().reverse();
}
