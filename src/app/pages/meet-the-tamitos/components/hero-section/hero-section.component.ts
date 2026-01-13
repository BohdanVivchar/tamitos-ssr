import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  signal,
} from '@angular/core';
import { TAMITOS } from '../../../../data/tamitos';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';

const STATE = {
  DEFAULT: '',
  HAT: 'hat',
  GLASSES: 'glasses',
  HAPPY: 'happy',
  SUIT: 'suit',
} as const;

type StateType = (typeof STATE)[keyof typeof STATE];

@Component({
  selector: 'ta-hero-section',
  imports: [CommonModule, TranslateModule],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
  host: { ngSkipHydration: 'true' },
})
export class HeroSectionComponent {
  data = TAMITOS;

  router = inject(Router);

  states = computed(() => {
    return [
      {
        state: STATE.DEFAULT,
        image: this.selectedTamitos().images.default,
        active: this.tamitosState() >= 0,
      },
      {
        state: STATE.HAT,
        image: '/assets/images/meet-the-tamitos/hero/hat-icon.png',
        active: this.tamitosState() >= 1,
      },
      {
        state: STATE.HAPPY,
        image: '/assets/images/meet-the-tamitos/hero/emotions-icon.png',
        active: this.tamitosState() >= 2,
      },
      {
        state: STATE.GLASSES,
        image: '/assets/images/meet-the-tamitos/hero/glasses-icon.png',
        active: this.tamitosState() >= 3,
      },
      {
        state: STATE.SUIT,
        image: '/assets/images/meet-the-tamitos/hero/suit-icon.png',
        active: this.tamitosState() >= 4,
      },
    ];
  });

  selectedTamitos = signal(this.data[0]);
  tamitosState = signal(0);
  tamitosImgage = computed(() => {
    const state = this.tamitosState();
    switch (state) {
      case 0:
        return this.selectedTamitos().images.default;
      case 1:
        return this.selectedTamitos().images.hat;
      case 2:
        return this.selectedTamitos().images['hat-happy'];
      case 3:
        return this.selectedTamitos().images['hat-happy-glasses'];
      case 4:
        return this.selectedTamitos().images['hat-happy-glasses-suit'];
      default:
        return this.selectedTamitos().images.default;
    }
  });

  nextState() {
    if (this.tamitosState() < 4) {
      this.tamitosState.update((s) => s + 1);
    }
  }

  prevState() {
    if (this.tamitosState() > 0) {
      this.tamitosState.update((s) => s - 1);
    }
  }

  setState(i: number) {
    this.tamitosState.set(i);
  }

  cards = TAMITOS;

  openDetails(name: string) {
    this.router.navigate(['o-tamitos', name]);
  }
}
