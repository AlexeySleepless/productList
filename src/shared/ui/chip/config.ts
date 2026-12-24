import { cva } from 'class-variance-authority';

export const chipConfig = cva(
    'rounded-full border px-3.5 py-1.5 relative inline-flex select-none appearance-none items-center outline-none duration-200 easy-in-out active:scale-active',
    {
        variants: {
            color: {
                important: 'text-important',
                favorite: 'text-favorite',
                primary: 'text-control-primary',
                selected: 'text-white',
            },
            border: {
                important: 'border-important',
                favorite: 'border-favorite',
                primary: 'border-control-primary',
            },
            background: {
                important: 'bg-important',
                favorite: 'bg-favorite',
                primary: 'bg-control-primary',
                default: 'bg-primary',
            },
        },
    },
);
