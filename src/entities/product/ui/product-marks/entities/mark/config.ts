import { cva } from 'class-variance-authority';

export const markConfig = cva(
    'h-2 w-1/5 -skew-x-45 after:w-[20px] after:absolute after:-inset-e-px after:bg-inherit after:block after:h-2',
    {
        variants: {
            color: {
                important: 'bg-important',
                favorite: 'bg-favorite',
            },
        },
    },
);
