import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TAMITOS } from '../../../../data/tamitos';

@Component({
  selector: 'ta-hero-section',
  imports: [CommonModule],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
})
export class HeroSectionComponent {
  cards = [
    {
      title: 'Noise',
      number: '01',
      description:
        'Everyday sounds feel overwhelming — trucks, clocks, voices. When the world is too loud, he retreats into quiet, reminding us that space to recharge is an act of kindness.',
      image: '/assets/images/tamitos/Noise.png',
      color: '#60B158',
    },
    {
      title: 'Talented',
      number: '02',
      description:
        'He carries a gift inside, unseen by many. It grows quietly until the right moment to shine, teaching us that true brilliance doesn’t need to shout to amaze.',
      image: '/assets/images/tamitos/Talented.png',
      color: '#F95F47',
    },
    {
      title: 'Apathy',
      number: '03',
      description:
        'He carries a gift inside, unseen by many. It grows quietly until the right moment to shine, teaching us that true brilliance doesn’t need to shout to amaze.',
      image: '/assets/images/tamitos/Apathy.png',
      color: '#188F52',
    },
    {
      title: 'Sleepless',
      number: '04',
      description:
        'While others dream, he lies awake with thoughts, colors, and ideas. Night feels endless, yet magical — a time for stars, imagination, and quiet adventures of his own.',
      image: '/assets/images/tamitos/Sleepless.png',
      color: '#1B9092',
    },
    {
      title: 'Overwhelm',
      number: '05',
      description:
        'When too much comes at once, his storm becomes a meltdown. Not anger, but overwhelm. With calm and safety, the storm passes and his balance slowly returns.',
      image: '/assets/images/tamitos/Overwhelm.png',
      color: '#FF6B6B',
    },
    {
      title: 'ADHD',
      number: '06',
      description:
        'He is constant motion — restless body, racing thoughts, endless spark. Chaos fuels creativity, and with patience and structure, his energy becomes light, joy, and fresh ideas.',
      image: '/assets/images/tamitos/ADHD.png',
      color: '#F7C81F',
    },
    {
      title: 'Sensori',
      number: '07',
      description:
        'He experiences life in high-definition — brighter colors, sharper sounds, deeper textures. This sensitivity can overwhelm, but also reveals beauty and magic invisible to others. Sensitivity is his strength.',
      image: '/assets/images/tamitos/Sensori.png',
      color: '#E36CAD',
    },
    {
      title: 'Loneliness',
      number: '08',
      description:
        'The world feels too fast and confusing, so he often watches from the side. Yet deep down, he hopes for someone who understands and shares his quiet space.',
      image: '/assets/images/tamitos/Loneliness.png',
      color: '#A957C6',
    },
    {
      title: 'Focus',
      number: '09',
      description:
        'Easily distracted by noise, yet lost for hours in tiny details when something fascinates him. He teaches us that focus can reveal hidden magic in overlooked places.',
      image: '/assets/images/tamitos/Focus.png',
      color: '#2CA6BF',
    },
  ];
}
