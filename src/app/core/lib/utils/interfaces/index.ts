export interface IAnimationOptions {
    /**
     * Name of the animation anchor that will be used in a template
     */
    anchor?: string;
    /**
     * Duration in ms
     */
    duration?: number;
    /**
     * Delay in ms
     *
     * Default: 0
     */
    delay?: number;

    direction?: string;
    /**
     * This parameter can only be set in a component's decorator.
     * Cannot be set in a template.
     *
     * Whether children animation should run 'before', 'together' or 'after' animation.
     * When set to 'none' chldren are not animated.
     *
     * Default: 'together'
     */
    animateChildren?: 'before' | 'together' | 'after' | 'none';
  }
  
  export interface IAttentionSeekerAnimationOptions extends IAnimationOptions {
    /**
     * Indicates the direction of the state change expression in attention seekers.
     *
     * <=> is bidirectional (triggers whenever the state changes)
     * => unidirectional (triggers whenever the state changes from false to true)
     *
     * Cannot be dynamic
     */
    direction?: '<=>' | '=>';
  }

  
export enum DateTimeFormats {
  dM = 'd.M.',
  EdM = 'E d.M.',
  dddd = 'dddd',
  DDMM = 'DD.MM.',
  DDMMYYYY = 'DD.MM.YYYY',
  DDMMYYYYHM = 'DD.MM.YYYY, HH:mm',
  DDMMYYYHHMMSS = 'DD.MM.YYYY HH:mm:ss',
  YYYY = 'YYYY',
  MMMM = 'MMMM',
  HM = 'HH:mm',
  HMS = 'HH:mm:ss',
  HMSZ = 'HH:mm:ssZ',
  YYYMMDD = 'YYYY-MM-DD',
  hmm = 'h:mm',
  mm = 'mm',
  h = 'h',
  l = 'l',
  L = 'L',
  LT = 'LT',
}

export enum TimeUnits {
  years = 'years',
  months = 'months',
  weeks = 'weeks',
  days = 'days',
  hours = 'hours',
  minutes = 'minutes',
  seconds = 'seconds',
}

export enum TimeUnit {
  year = 'year',
  month = 'month',
  week = 'week',
  isoWeek = 'isoWeek',
  day = 'day',
  hour = 'hour',
  minutes = 'minute',
  second = 'second',
}

export const DAY_IN_WEEK_SATURDAY = 6;
export const DAY_IN_WEEK_SUNDAY = 0;
