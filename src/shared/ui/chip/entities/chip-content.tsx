import type { BaseChipProps } from '../types';

export const ChipContent = ({
    icon,
    text,
}: Pick<BaseChipProps, 'icon' | 'text'>) => {
    return (
        <div className="flex items-center gap-2">
            {icon}
            <span className="font-medium text-base leading-norma">{text}</span>
        </div>
    );
};
