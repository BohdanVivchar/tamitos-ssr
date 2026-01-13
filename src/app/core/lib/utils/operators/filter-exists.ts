import { OperatorFunction } from 'rxjs';
import { filter } from 'rxjs/operators';

export function filterExists<T>(): OperatorFunction<T, T> {
    return filter((i) => !!i);
}
