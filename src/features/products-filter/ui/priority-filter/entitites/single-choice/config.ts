import type { ChipUIProps } from './types';

export const DEFAULT_CHIP_PROPS: ChipUIProps = {
    color: 'default',
    variant: 'outlined',
};

export const CHECKED_CHIP_PROPS: ChipUIProps = {
    color: 'primary',
    variant: 'filled',
};

const HEIGHT = '36px';
export const CHIP_SX = {
    height: HEIGHT,
    borderRadius: HEIGHT,
};
