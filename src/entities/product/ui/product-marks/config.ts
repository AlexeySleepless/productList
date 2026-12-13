import { cva } from 'class-variance-authority';
import type { MarkValue } from './types';

export const MARK_ORDER: MarkValue[] = ['important', 'favorite'];

export const startConfig = cva(
    'absolute w-4 h-4 top-0 left-0 border-r-16 border-r-transparent border-t-16',
    {
        variants: {
            color: {
                important: 'border-t-important',
                favorite: 'border-t-favorite',
            },
        },
    },
);
