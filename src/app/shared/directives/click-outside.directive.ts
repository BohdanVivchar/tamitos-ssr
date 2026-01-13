import {
  AfterViewInit,
  Directive,
  ElementRef,
  EventEmitter,
  OnDestroy,
  Output,
} from '@angular/core';

@Directive({
  selector: '[clickOutsideDirective]',
  standalone: true,
})
export class ClickOutsideDirective implements AfterViewInit, OnDestroy {
  @Output() clickedOutside = new EventEmitter<void>();

  private onClick = this.detectClick.bind(this);

  constructor(public elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.addEventListener('click', this.onClick);
    }, 0);
  }

  ngOnDestroy(): void {
    window.removeEventListener('click', this.onClick);
  }

  detectClick(event: MouseEvent) {
    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    const x = event.clientX;
    const y = event.clientY;

    if (
      !(x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom)
    ) {
      this.clickedOutside.emit();
      console.log('Clicked outside!');
    }
  }
}
