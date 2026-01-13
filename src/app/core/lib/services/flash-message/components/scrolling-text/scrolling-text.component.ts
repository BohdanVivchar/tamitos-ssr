import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  input,
  Renderer2,
  signal,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'qc-scrolling-text',
  imports: [CommonModule],
  templateUrl: './scrolling-text.component.html',
  styleUrl: './scrolling-text.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollingTextCoreComponent implements AfterViewInit {
  @ViewChild('textContent', { static: true }) textContent!: ElementRef;
  autoScroll = input<boolean>(false);
  isScrolling = signal<boolean>(this.autoScroll());
  scrollSpeed = input(50);

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit() {
    setTimeout(() => this.checkTextWidth(), 500);
  }

  @HostListener('window:resize')
  onResize() {
    this.checkTextWidth();
  }

  checkTextWidth() {
    const textElement = this.textContent.nativeElement;
    const containerElement = textElement.parentElement;
    const firstChild = textElement.firstElementChild;
    this.renderer.addClass(firstChild, 'scrolling-text');
    this.renderer.removeClass(firstChild, 'scrolling');
    this.isScrolling.set(false);
    if (textElement.scrollWidth > containerElement.clientWidth) {
      this.renderer.addClass(firstChild, 'scrolling');
      this.renderer.setStyle(
        firstChild,
        'animation-duration',
        `${textElement.scrollWidth / this.scrollSpeed()}s`
      );
      this.isScrolling.set(true);
    } else {
      this.renderer.removeClass(firstChild, 'scrolling');
      this.isScrolling.set(false);
    }
  }
}
