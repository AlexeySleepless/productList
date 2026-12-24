import type { ControlledPromise, RejectFn, ResolveFn } from './types';

export function withResolvers<T>() {
    let resolve: ResolveFn<T> | undefined;
    let reject: RejectFn | undefined;
    const promise = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject } as ControlledPromise<T>;
}
