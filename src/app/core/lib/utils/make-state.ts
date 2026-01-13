import { BehaviorSubject, MonoTypeOperatorFunction, Observable } from 'rxjs';
import { publishReplay, refCount } from 'rxjs/operators';

import { operatorsReducer } from './operators-reducer';

/**
 * Example:
 *
 * // Initialize object
 * const test = factoryState<ITest>(null, [
 *       shareReplay(),
 *       map(i => {
 *           console.log('map', i);
 *           return i;
 *       }),
 *       delay(1000),
 *       tap(i => {
 *           console.log('tap', i);
 *           return i;
 *       }),
 *       filterExists(),
 *       map(i => {
 *           console.log('map 1', i);
 *           return i;
 *       }),
 *   ]);
 *
 * // subscribe to event
 * test.event$.subscribe(res => console.log('res 2: ' + res));
 *
 * // Set data
 * test.set({ testObject });
 *
 * // get data
 * test.value();
 */

export interface MakeState<T> {
    set: (newState: T) => void;
    value: () => T;
    event$: Observable<T>;
    event: BehaviorSubject<T>;
}

export const makeState = <T>(defaultState: T, operators: MonoTypeOperatorFunction<T>[] = [publishReplay(1), refCount()]): MakeState<T>  => {
    const event = new BehaviorSubject<T>(defaultState);
    const event$: Observable<T> = event.asObservable().pipe(
        operatorsReducer<T>(...operators)
    );

    return {
        set: (newState: T) => {
            event.next(newState);
        },
        value: () => event.getValue(),
        event$: event$,
        event: event
    };
};
