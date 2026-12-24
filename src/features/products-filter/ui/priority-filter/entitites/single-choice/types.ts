import type { ChipProps } from '@mui/material';
import type { ChipType } from '@shared/ui/chip';

export interface Option<T = string> {
    label: string;
    value: T;
}

export interface SingleChoiceProps<T = string> {
    options: Option<T>[];
    value?: T;
    onChange: (value: T) => void;
    chipType?: ChipType;
    name: string;
}

export type ChipUIProps = Required<Pick<ChipProps, 'color' | 'variant'>>;
