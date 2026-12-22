import { useId } from 'react';
import type { ChipLabelProps } from './types';
import { getChipClasses } from '../helpers/get-chip-classes';
import { ChipContent } from '../entities/chip-content';

export const ChipLabel = ({
    type,
    chipType = 'primary',
    name,
    icon,
    text,
    isSelect,
    onChange,
}: ChipLabelProps) => {
    const id = useId();
    const className = getChipClasses({ chipType, isSelect });
    return (
        <label htmlFor={id} className={className}>
            <input
                id={id}
                type={type}
                name={name}
                checked={isSelect}
                onChange={onChange}
                className="cursor-inherit absolute opacity-0 left-0 top-0 size-full"
            />
            <ChipContent icon={icon} text={text} />
        </label>
    );
};
