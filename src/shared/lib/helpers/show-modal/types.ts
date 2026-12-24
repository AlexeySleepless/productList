import type { ReactNode } from 'react';

export type Payload<T> =
    | {
          action: 'submit';
          value: T;
      }
    | {
          action: 'dismiss' | 'error';
          reason?: string;
      };

interface RenderFnParams<T> {
    onSubmit: (value: T) => void;
    onDismiss: (reason?: string) => void;
    open: boolean;
}

export type RenderFn<T> = (params: RenderFnParams<T>) => ReactNode;
