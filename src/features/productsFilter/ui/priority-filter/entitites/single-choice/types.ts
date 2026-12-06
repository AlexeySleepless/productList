import type { ChipProps } from '@mui/material';

export interface Option<T = string> {
    label: string;
    value: T;
}

export interface SingleChoiceProps<T = string> {
    options: Option<T>[];
    value?: T;
    onChange: (value: T) => void;
}

export type ChipUIProps = Required<Pick<ChipProps, 'color' | 'variant'>>;
