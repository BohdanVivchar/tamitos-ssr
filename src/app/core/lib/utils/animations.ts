import {
  AUTO_STYLE,
  AnimationReferenceMetadata,
  AnimationTriggerMetadata,
  animate,
  animateChild,
  animation,
  group,
  keyframes,
  query,
  stagger,
  state,
  style,
  transition,
  trigger,
  useAnimation,
} from '@angular/animations';
import { IAnimationOptions } from './interfaces';

export const childFadeIn = trigger('childEnterAnimation', [
  transition('* <=> *', [
    query(':enter', [style({ opacity: 0 })], { optional: true }),
    query(':enter', [animate('.2s ease-in-out', style({ opacity: 1 }))], {
      optional: true,
    }),
  ]),
]);

export const growInOut = trigger('growInOut', [
  state(
    '*',
    style({
      opacity: 1,
      height: AUTO_STYLE,
      margin: AUTO_STYLE,
      padding: AUTO_STYLE,
    })
  ),
  state(
    'void',
    style({
      opacity: 0,
      height: 0,
      margin: 0,
      padding: 0,
    })
  ),
  transition('*<=>*', animate('.3s ease')),
]);

export const growInOutNoDelay = trigger('growInOutNoDelay', [
  state(
    'void',
    style({
      opacity: 0,
      height: 0,
    })
  ),
  state(
    '*',
    style({
      opacity: 1,
      height: AUTO_STYLE,
    })
  ),
  transition('* => *', animate('.3s ease')),
]);

export const fuildHeight = trigger('fluidHeight', [
  state(
    '*',
    style({
      opacity: 1,
      height: AUTO_STYLE,
    })
  ),
  state(
    'void',
    style({
      opacity: 0,
      height: 0,
    })
  ),
  transition('*<=>*', animate('.4s ease')),
]);

export const fadeIn = trigger('fadeIn', [
  state(
    '*',
    style({
      opacity: 1,
    })
  ),
  state(
    'void',
    style({
      opacity: 0,
    })
  ),
  transition('*<=>*', animate('.3s ease')),
]);

export const hoverButtonExpand = trigger('hoverButtonExpand', [
  state(
    'hidden',
    style({
      width: AUTO_STYLE,
    })
  ),
  state(
    'visible',
    style({
      width: '100%',
    })
  ),
  transition('*=>*', animate('.3s ease')),
]);

export const hoverButtonShrink = trigger('hoverButtonShrink', [
  state(
    'hidden',
    style({
      width: 0,
    })
  ),
  state(
    'visible',
    style({
      width: AUTO_STYLE,
    })
  ),

  transition('*=>*', animate('.3s ease')),
]);
export const horizontalGrow = trigger('horizontalGrow', [
  state(
    'void',
    style({
      width: 0,
      margin: 0,
      padding: 0,
      opacity: 0,
    })
  ),
  state(
    '*',
    style({
      width: AUTO_STYLE,
      margin: AUTO_STYLE,
      padding: AUTO_STYLE,
      opacity: 1,
    })
  ),
  transition('*=>*', animate('.3s ease')),
]);

export const scrollSnapAnimation = trigger('scrollSnapAnimation', [
  state(
    'mandatory',
    style({
      scrollSnapType: 'x mandatory',
    })
  ),
  state(
    'unset',
    style({
      scrollSnapType: 'unset',
    })
  ),
  transition('mandatory <=> unset', [animate('0.3s ease-in-out')]),
]);

export const listAnimation = trigger('listAnimation', [
  transition('* <=> *', [
    query(
      ':enter',
      [
        style({ opacity: 0 }),
        stagger(100, [animate('200ms ease-in', style({ opacity: 1 }))]),
      ],
      { optional: true }
    ),
  ]),
]);

export const popupSlide = trigger('popupSlide', [
  transition(':enter', [
    style({
      opacity: 0,
      zIndex: 99,
      transform: 'translate({{translateXclosed}}, {{translateYclosed}})',
    }),
    animate(
      '.2s cubic-bezier(.17,.67,.62,.93)',
      style({
        opacity: 1,
        zIndex: 99,
        transform: 'translate({{translateXopened}}, {{translateYopened}})',
      })
    ),
  ]),
  transition(':leave', [
    style({
      opacity: 1,
      zIndex: 99,
      transform: 'translate({{translateXopened}}, {{translateYopened}})',
    }),
    animate(
      '.15s cubic-bezier(.17,.67,.62,.93)',
      style({
        opacity: 0,
        zIndex: 99,
        transform: 'translate({{translateXclosed}}, {{translateYclosed}})',
      })
    ),
  ]),
]);

export const fadeInOut = trigger('fadeInOut', [
  state(
    'void',
    style({
      opacity: 0,
      position: 'relative',
      zIndex: 999,
    })
  ),
  state(
    '*',
    style({
      opacity: 1,
      zIndex: 999,
      position: 'relative',
    })
  ),
  transition('* => *', animate('.3s ease')),
]);
export const pureFadeInOut = trigger('pureFadeInOut', [
  state(
    'void',
    style({
      opacity: 0,
    })
  ),
  state(
    '*',
    style({
      opacity: 1,
    })
  ),
  transition('* => *', animate('.3s ease')),
]);

export const fadeOut = trigger('fadeOut', [
  transition(':leave', [
    style({
      opacity: 1,
    }),
    animate(
      '.2s ease-in-out',
      style({
        opacity: 0,
      })
    ),
  ]),
]);

export const horizontalGrowInOut = trigger('horizontalGrowInOut', [
  state(
    'void',
    style({
      opacity: 0,
      width: 0,
      margin: 0,
      padding: 0,
      overflow: 'hidden',
    })
  ),
  state(
    '*',
    style({
      opacity: 1,
      width: AUTO_STYLE,
      margin: AUTO_STYLE,
      padding: AUTO_STYLE,
      overflow: AUTO_STYLE,
    })
  ),
  transition('* => *', animate('.3s ease')),
]);

export const openAnim = trigger('openAnim', [
  state(
    '*',
    style({
      height: AUTO_STYLE,
      paddingTop: AUTO_STYLE,
      paddingBottom: AUTO_STYLE,
    })
  ),
  state(
    'void',
    style({
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
    })
  ),
  transition('* => *', animate('.3s ease')),
]);

export const voidTransitionIn = trigger('voidTransitionIn', [
  transition(':enter', [
    style({
      opacity: 0,
    }),
    animate(
      '.2s ease-in-out',
      style({
        opacity: 1,
      })
    ),
  ]),
]);

export const voidTransitionInGrow = trigger('voidTransitionInGrow', [
  transition(':enter', [
    style({
      opacity: 0,
      height: 0,
    }),
    animate(
      '.2s ease-in-out',
      style({
        opacity: 1,
        height: AUTO_STYLE,
      })
    ),
  ]),
]);

export const bannerTabEnterAnimation = trigger('bannerTabEnterAnimation', [
  transition(':enter', [
    style({
      opacity: 0,
      transform: `translateY(10%)`,
    }),
    animate(
      '.25s ease-in-out',
      style({
        opacity: 1,
        transform: 'translateY(0%)',
      })
    ),
  ]),
  // transition(':leave', [
  //   style({
  //     opacity: 1,
  //   }),
  //   animate(
  //     '.1s ease-in-out',
  //     style({
  //       opacity: 0,
  //     })
  //   ),
  // ]),
]);

export const scaleIn = trigger('scaleIn', [
  transition(':enter', [
    style({
      opacity: 0,
      transform: `scale(0.85)`,
    }),
    animate(
      '.25s ease-in-out',
      style({
        opacity: 1,
        transform: `scale(1)`,
      })
    ),
  ]),
]);

export const leaderboardListAnimation = trigger('leaderboardListAnimation', [
  transition('* => *', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateX(-20px)' }),
        stagger(50, [
          animate(
            '400ms ease-out',
            style({ opacity: 1, transform: 'translateX(0)' })
          ),
        ]),
      ],
      { optional: true }
    ),
    query(
      ':leave',
      [
        style({ opacity: 1, transform: 'translateX(0)' }),
        stagger(10, [
          animate(
            '100ms ease-out',
            style({ opacity: 0, transform: 'translateX(-20px)' })
          ),
        ]),
      ],
      { optional: true }
    ),
  ]),
]);

export const nftCardsListAnimation = trigger('nftCardsListAnimation', [
  transition('* => *', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'scale(0.93)' }),
        stagger(50, [
          animate(
            '400ms ease-out',
            style({ opacity: 1, transform: 'scale(1)' })
          ),
        ]),
      ],
      { optional: true }
    ),
  ]),
]);

export const enterInAnimation = trigger('enterInAnimation', [
  transition(':enter', [
    style({
      opacity: 0,
      transform: `translate( {{enterOffset}}, {{yOffset}})`,
    }),
    animate(
      '.25s ease-in-out',
      style({
        opacity: 1,
        transform: 'translate({{xOffset}}, {{yOffset}})',
      })
    ),
  ]),
  transition(':leave', [
    style({
      opacity: 1,
    }),
    animate(
      '.1s ease-in-out',
      style({
        opacity: 0,
      })
    ),
  ]),
]);

export const grow = trigger('grow', [
  transition(
    '* <=> *',
    [style({ height: '{{startHeight}}px' }), animate('.25s ease')],
    {
      params: { startHeight: 0 },
    }
  ),
]);

export function useAnimationIncludingChildren(
  animation: AnimationReferenceMetadata,
  options?: IAnimationOptions
) {
  return [
    ...(options && options.animateChildren === 'before'
      ? [query('@*', animateChild(), { optional: true })]
      : []),
    group([
      useAnimation(animation),
      ...(!options ||
      !options.animateChildren ||
      options.animateChildren === 'together'
        ? [query('@*', animateChild(), { optional: true })]
        : []),
    ]),
    ...(options && options.animateChildren === 'after'
      ? [query('@*', animateChild(), { optional: true })]
      : []),
  ];
}

const wobble = () =>
  animation([
    animate(
      '{{duration}}ms {{delay}}ms',
      keyframes([
        style({
          visibility: AUTO_STYLE,
          transform: 'translate3d(0, 0, 0)',
          easing: 'ease',
          offset: 0,
        }),
        style({
          transform: 'translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg)',
          easing: 'ease',
          offset: 0.15,
        }),
        style({
          transform: 'translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg)',
          easing: 'ease',
          offset: 0.3,
        }),
        style({
          transform: 'translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg)',
          easing: 'ease',
          offset: 0.45,
        }),
        style({
          transform: 'translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg)',
          easing: 'ease',
          offset: 0.6,
        }),
        style({
          transform: 'translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg)',
          easing: 'ease',
          offset: 0.75,
        }),
        style({ transform: 'translate3d(0, 0, 0)', easing: 'ease', offset: 1 }),
      ])
    ),
  ]);

const DEFAULT_DURATION = 1000;

export function wobbleAnimation(
  options?: IAnimationOptions
): AnimationTriggerMetadata {
  return trigger((options && options.anchor) || 'wobble', [
    transition(
      `0 ${(options && options.direction) || '<=>'} 1`,
      [...useAnimationIncludingChildren(wobble(), options)],
      {
        params: {
          delay: (options && options.delay) || 0,
          duration: (options && options.duration) || DEFAULT_DURATION,
        },
      }
    ),
  ]);
}

export function wobbleOnEnterAnimation(
  options?: IAnimationOptions
): AnimationTriggerMetadata {
  return trigger((options && options.anchor) || 'wobbleOnEnter', [
    transition(
      ':enter',
      [
        style({ visibility: 'hidden' }),
        ...useAnimationIncludingChildren(wobble(), options),
      ],
      {
        params: {
          delay: (options && options.delay) || 0,
          duration: (options && options.duration) || DEFAULT_DURATION,
        },
      }
    ),
  ]);
}

export interface ISlideInRightAnimationOptions extends IAnimationOptions {
  /**
   * Translate, possible units: px, %, em, rem, vw, vh
   *
   * Default: 100%
   */
  translate?: string;
}

const slideInRight = () =>
  animation([
    animate(
      '{{duration}}ms {{delay}}ms',
      keyframes([
        style({
          visibility: 'visible',
          transform: 'translate3d({{translate}}, 0, 0)',
          easing: 'ease',
          offset: 0,
        }),
        style({ transform: 'translate3d(0, 0, 0)', easing: 'ease', offset: 1 }),
      ])
    ),
  ]);

export function slideInRightAnimation(
  options?: ISlideInRightAnimationOptions
): AnimationTriggerMetadata {
  return trigger((options && options.anchor) || 'slideInRight', [
    transition(
      '0 => 1',
      [
        style({ visibility: 'hidden' }),
        ...useAnimationIncludingChildren(slideInRight(), options),
      ],
      {
        params: {
          delay: (options && options.delay) || 0,
          duration: (options && options.duration) || DEFAULT_DURATION,
          translate: (options && options.translate) || '100%',
        },
      }
    ),
  ]);
}

export function slideInRightOnEnterAnimation(
  options?: ISlideInRightAnimationOptions
): AnimationTriggerMetadata {
  return trigger((options && options.anchor) || 'slideInRightOnEnter', [
    transition(
      ':enter',
      [
        style({ visibility: 'hidden' }),
        ...useAnimationIncludingChildren(slideInRight(), options),
      ],
      {
        params: {
          delay: (options && options.delay) || 0,
          duration: (options && options.duration) || DEFAULT_DURATION,
          translate: (options && options.translate) || '100%',
        },
      }
    ),
  ]);
}

const slideInUp = () =>
  animation([
    animate(
      '{{duration}}ms {{delay}}ms',
      keyframes([
        style({
          visibility: 'visible',
          transform: 'translate3d(0, {{translate}}, 0)',
          easing: 'ease',
          offset: 0,
        }),
        style({ transform: 'translate3d(0, 0, 0)', easing: 'ease', offset: 1 }),
      ])
    ),
  ]);

export interface ISlideInUpAnimationOptions extends IAnimationOptions {
  /**
   * Translate, possible units: px, %, em, rem, vw, vh
   *
   * Default: 100%
   */
  translate?: string;
}
export function slideInUpAnimation(
  options?: ISlideInUpAnimationOptions
): AnimationTriggerMetadata {
  return trigger((options && options.anchor) || 'slideInUp', [
    transition(
      '0 => 1',
      [
        style({ visibility: 'hidden' }),
        ...useAnimationIncludingChildren(slideInUp(), options),
      ],
      {
        params: {
          delay: (options && options.delay) || 0,
          duration: (options && options.duration) || DEFAULT_DURATION,
          translate: (options && options.translate) || '100%',
        },
      }
    ),
  ]);
}

export function slideInUpOnEnterAnimation(
  options?: ISlideInUpAnimationOptions
): AnimationTriggerMetadata {
  return trigger((options && options.anchor) || 'slideInUpOnEnter', [
    transition(
      ':enter',
      [
        style({ visibility: 'hidden' }),
        ...useAnimationIncludingChildren(slideInUp(), options),
      ],
      {
        params: {
          delay: (options && options.delay) || 0,
          duration: (options && options.duration) || DEFAULT_DURATION,
          translate: (options && options.translate) || '100%',
        },
      }
    ),
  ]);
}
