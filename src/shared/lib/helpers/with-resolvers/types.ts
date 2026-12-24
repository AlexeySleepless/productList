export type ResolveFn<T> = (value: T | PromiseLike<T>) => void;
export type RejectFn = (reason?: string) => void;

export interface ControlledPromise<T> {
    promise: Promise<T>;
    resolve: ResolveFn<T>;
    reject: RejectFn;
}
