import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core';

@Component({
  selector: 'ta-gif-card',
  imports: [CommonModule],
  templateUrl: './gif-card.component.html',
  styleUrl: './gif-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GifCardComponent {
  @Input() gif!: { link: string; src: string };
  isCopied = signal(false);

  copyLink() {
    navigator.clipboard.writeText(this.gif.link).then(() => {
      this.isCopied.set(true);

      setTimeout(() => {
        this.isCopied.set(false);
      }, 5000);
    });
  }

  downloadGif() {
    const a = document.createElement('a');
    a.href = this.gif.src;
    a.download = this.gif.src.split('/').pop() || 'tamitos.gif';
    a.click();
  }
}
