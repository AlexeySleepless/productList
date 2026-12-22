import { ChipContent } from '../entities/chip-content';
import { getChipClasses } from '../helpers/get-chip-classes';
import type { ChipButtonProps } from './types';

export const ChipButton = ({
    chipType = 'primary',
    icon,
    text,
    isSelect,
    onClick,
}: ChipButtonProps) => {
    const className = getChipClasses({ chipType, isSelect });
    return (
        <button className={className} onClick={onClick}>
            <ChipContent icon={icon} text={text} />
        </button>
    );
};
