import { Injectable, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';

/*
localy create sound DICTIONARY for sound service to use it
example:
export const QP_SOUND_DICTIONARY = {
    button_hover: '/assets/sounds/button_hover.mp3',
    button_click: '/assets/sounds/button_click.mp3',
    fly_in: '/assets/sounds/fly_in.mp3',
}

//call the sound service to play desired sound on desired event in the app
this.globalSoundService.playAudio(QP_SOUND_DICTIONARY.button_hover);

*/

@Injectable({
  providedIn: 'root',
})
export class GlobalSoundService {
  soundEnabled = signal<boolean>(true);
  soundEnabled$ = toObservable(this.soundEnabled);

  activeAudio = new Audio();

  playAudio(url: string) {
    if (this.soundEnabled()) {
      if (this.isAudioPlaying()) {
        this.activeAudio.pause();
      }

      this.activeAudio = new Audio(url);
      this.activeAudio.currentTime = 0;
      this.activeAudio.play();
    }
  }

  pauseAudio() {
    this.activeAudio.pause();
    this.activeAudio.currentTime = 0;
  }

  muteAudio() {
    this.soundEnabled.set(false);
  }

  enableAudio() {
    this.soundEnabled.set(true);
  }

  private isAudioPlaying(): boolean {
    return !this.activeAudio.paused && this.activeAudio.duration > 0;
  }
}
