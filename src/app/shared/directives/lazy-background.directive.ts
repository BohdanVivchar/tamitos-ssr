import { Directive, ElementRef, Input, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[lazyBackground]',
  standalone: true,
})
export class LazyBackgroundDirective implements AfterViewInit {
  @Input() lazyBackground!: string;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  ngAfterViewInit() {
    // Only run in the browser
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry], obs) => {
        if (entry.isIntersecting) {
          this.el.nativeElement.style.backgroundImage = `url('${this.lazyBackground}')`;
          obs.unobserve(this.el.nativeElement);
        }
      },
      {
        rootMargin: '200px 0px', // preload 200px before
        threshold: 0.01,
      },
    );

    observer.observe(this.el.nativeElement);
  }
}
