import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'ta-roadmap',
  imports: [CommonModule],
  templateUrl: './roadmap.component.html',
  styleUrl: './roadmap.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class RoadmapComponent {
  cards = [
    {
      color: '#FF6B6B',
      image: '/assets/images/tamitos/Overwhelm.png',
      quarter: 'Q4 2025',
      title: 'Token Launch + Claim',
    },
    {
      color: '#E36CAD',
      image: '/assets/images/tamitos/Sensori.png',
      quarter: 'Q4 2026',
      title: 'Staking Pools + Rewards',
    },
    {
      color: '#F7C81F',
      image: '/assets/images/tamitos/ADHD.png',
      quarter: 'Q4 2026',
      title: 'Token Launch + Claim',
    },
    {
      color: '#2CA6BF',
      image: '/assets/images/tamitos/Focus.png',
      quarter: 'Q4 2026',
      title: 'DAO governance & charity funding round',
      maxWidth: '41.8125rem',
    },
    {
      color: '#60B158',
      image: '/assets/images/tamitos/Noise.png',
      quarter: 'Q4 2026',
      title: 'Game integration / partnerships',
    },
  ];
}
