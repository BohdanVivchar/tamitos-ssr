import { OperatorFunction } from 'rxjs';
import { filter } from 'rxjs/operators';

export function filterNotNull<T>(): OperatorFunction<T, T> {
    return filter((i) => i !== null);
}
