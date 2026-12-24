import { cva } from 'class-variance-authority';

export const CHECKED_PATH = (
    <path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
);

export const DEFAULT_PATH = (
    <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path>
);

export const checkboxConfig = cva(
    `relative inline-flex justify-center items-center 
    bg-transparent cursor-pointer p-2 transition-all 
    duration-200 easy text-2xl`,
    {
        variants: {
            color: {
                primary: 'text-control-primary',
                'primary-alternative': 'text-control-primary-alternative',
                secondary: 'text-control-secondary',
            },
            size: {
                m: 'min-w-8 min-h-8',
                l: 'min-w-12 min-h-12',
            },
        },
    },
);
