import type { FilterChipLabelProps } from './types';

export const FilterChipLabel = ({ label, count }: FilterChipLabelProps) => {
    if (!count) {
        return label;
    }
    return (
        <span className="inline-flex gap-1 items-center">
            {label}

            <span className="font-semibold text-base leading-5">{count}</span>
        </span>
    );
};
