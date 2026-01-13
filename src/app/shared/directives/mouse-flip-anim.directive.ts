import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { GsapAnimationService } from '../../core';

@Directive({
  selector: '[qsMouseFlipAnim]',
  standalone: true,
})
export class MouseFlipAnimDirective implements OnInit {
  @Input() customElement: HTMLElement | null = null;
  @Input() flipPower = 30;
  @Input() lightEffect = false;
  @Input() disabled = false;
  @Input() reversed = false;

  ngOnInit(): void {
    const card = this.customElement || (this.el.nativeElement as HTMLElement);
    const parent = card.parentElement;
    if (parent) {
      parent.style.perspective = '93.75rem';
    }
    card.style.transformStyle = 'preserve-3d';
    card.style.transition = 'all 0.3s ease';

    card.classList.add('g-mouse-light');
  }

  constructor(
    private animService: GsapAnimationService,
    private el: ElementRef,
  ) {}

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.disabled) {
      this.el.nativeElement.style.transform = 'none';
      return;
    }

    const card = this.customElement || (this.el.nativeElement as HTMLElement);
    this.animService.onMouseMove(card, event, this.flipPower);

    if (this.lightEffect) {
      const x = event.pageX - 750;
      const y = event.pageY - card.offsetTop - 100;

      card.style.setProperty('--x', x + 'px');
      card.style.setProperty('--y', y + 'px');
    }
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.disabled) {
      return;
    }

    const card = this.customElement || (this.el.nativeElement as HTMLElement);
    this.animService.onMouseLeave(card);

    if (this.lightEffect) {
      card.style.setProperty('--x', '0px');
      card.style.setProperty('--y', '0px');
    }
  }
}
