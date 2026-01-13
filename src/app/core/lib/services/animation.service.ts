import { ElementRef, Injectable } from '@angular/core';
import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({
  providedIn: 'root',
})
export class GsapAnimationService {
  constructor() {
    gsap.registerPlugin(ScrollTrigger);
  }

  scrollLeft(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
      duration,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
      duration?: number;
    },
  ): void {
    gsap.from(element.nativeElement, {
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
      duration: duration || 1.5,
      opacity: 0,
      x: '-100%',
      delay: delay || 0,
      onComplete: () => null,
      ease: ease ? ease : 'back.out(1)',
      onStart: onStart || undefined,
    });
  }

  scrollLeftNoReverse(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    tl.from(element.nativeElement, {
      duration: 1.5,
      opacity: 0,
      x: '-100%',
      delay: delay || 0,
      onComplete: () => {},
      ease: 'back.out(1)',
      onStart: onStart || undefined,
    });
  }

  scrollRight(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
      duration,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
      duration?: number;
    },
  ): void {
    gsap.from(element.nativeElement, {
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
      duration: duration || 1.5,
      opacity: 0,
      x: '100%',
      delay: delay || 0,
      onComplete: () => null,
      ease: ease ? ease : 'back.out(1)',
      onStart: onStart || undefined,
    });
  }

  scrollRotateBottomLeft(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 65%',
        toggleActions: 'restart reverse restart reverse',
      },
    });

    tl.from(element.nativeElement, {
      duration: 0.9,
      opacity: 0,
      x: '-100%',
      delay: delay || 0,
      onComplete: () => null,
      ease: 'ease',
      onStart: onStart || (() => ScrollTrigger.refresh()),
    });
  }

  scrollRotateBottomRight(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
    });

    tl.from(element.nativeElement, {
      duration: 0.9,
      opacity: 0,
      x: '100%',
      delay: delay || 0.3,
      onComplete: () => null,
      ease: 'ease',
      onStart: onStart || (() => ScrollTrigger.refresh()),
    });
  }

  cardAppear(
    element: ElementRef,
    {
      delay,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
    });
    tl.from(element.nativeElement, {
      duration: 1.5,
      opacity: 0,
      delay: delay || 0,
      onStart: onStart || undefined,
    });
  }

  scrollBottom(
    element: ElementRef,
    {
      delay,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
    });
    tl.from(element.nativeElement, {
      duration: 1.5,
      opacity: 0,
      transform: 'translateY(50%)',
      ease: 'back.out(1)',
      delay: delay || 0,
      onStart: onStart || undefined,
    });
  }

  scrollPopup(
    element: ElementRef,
    {
      delay,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
    });
    tl.from(element.nativeElement, {
      duration: 1.5,
      opacity: 0,
      transform: 'scale(0.5)',
      ease: 'back.out(1)',
      delay: delay || 0,
      onStart: onStart || undefined,
    });
  }

  scrollRightStaged(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    gsap.from([...element.nativeElement.children], {
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
      duration: 1.7,
      opacity: 0,
      x: '100%',
      scale: 1,
      delay: delay || 0,
      ease: 'back.out(1)',
      stagger: 0.3,
      onStart: onStart || undefined,
    });
  }

  scrollRightStagedNoReverse(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    gsap.from([...element.nativeElement.children], {
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      duration: 1.7,
      opacity: 0,
      x: '100%',
      scale: 1,
      delay: delay || 0,
      ease: 'back.out(1)',
      stagger: 0.3,
      onStart: onStart || undefined,
    });
  }

  scrollLeftStaged(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    gsap.from([...element.nativeElement.children], {
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
      duration: 1.7,
      opacity: 0,
      x: '-100%',
      scale: 1,
      delay: delay || 0,
      ease: 'back.out(1)',
      stagger: 0.3,
      onStart: onStart || undefined,
    });
  }

  scrollLeftStagedPlain(
    element: ElementRef,
    {
      delay,
      ease,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    gsap.from([...element.nativeElement.children], {
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
      duration: 1.7,
      opacity: 0,
      x: '-100%',
      scale: 1,
      delay: delay || 0,
      ease: 'back.out(1)',
      stagger: 0.3,
      onStart: onStart || undefined,
    });
  }

  onMouseMove(element: HTMLElement, event: MouseEvent, level?: number): void {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const centerX = mouseX - rect.width / 2;
    const centerY = mouseY - rect.height / 2;
    const rotateX = (centerY / rect.height) * -(level ?? 10);
    const rotateY = (-centerX / rect.width) * -(level ?? 10);
    gsap.to(element, {
      duration: 1.5,
      rotateX: `${rotateX}deg`,
      rotateY: `${rotateY}deg`,
      ease: 'power3',
    });
  }

  onMouseLeave(element: HTMLElement): void {
    gsap.to(element, {
      duration: 1.5,
      rotateX: `0deg`,
      rotateY: `0deg`,
      ease: 'power3',
    });
  }

  onMouseMoveTranslate(element: HTMLElement, event: MouseEvent, level?: number): void {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const centerX = mouseX - rect.width / 2;
    const centerY = mouseY - rect.height / 2;

    // Calculate translation (only if noTranslate is false or undefined)
    const translateX = (centerX / rect.width) * (level ?? 10);
    const translateY = (centerY / rect.height) * (level ?? 10);

    // Apply rotation and optional translation using GSAP
    gsap.to(element, {
      duration: 1.5,
      x: translateX,
      y: translateY,
      ease: 'power3',
    });
  }

  scrollTextBottom(
    element: ElementRef,
    {
      delay,
      onStart,
      trigger,
    }: {
      delay: number;
      ease?: string;
      onStart?: () => void;
      trigger?: HTMLElement;
    },
  ): void {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger ? trigger : element.nativeElement,
        start: 'top 80%',
        toggleActions: 'restart reverse restart reverse',
      },
    });
    tl.from(element.nativeElement, {
      duration: 2.5,
      opacity: 0,
      transform: 'translateY(100%)',
      ease: 'elastic.out(1,1)',
      delay: delay || 0,
      onStart: onStart || undefined,
    });
  }
}
