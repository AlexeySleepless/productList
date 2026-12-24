import { chipConfig } from '../config';
import type { BaseChipProps } from '../types';

export const getChipClasses = ({
    isSelect,
    chipType,
}: Pick<BaseChipProps, 'chipType' | 'isSelect'>) => {
    const color = isSelect ? 'selected' : chipType;
    const background = isSelect ? chipType : 'default';
    return chipConfig({ color, background, border: chipType });
};
