import { ChipLabel } from '@shared/ui/chip';
import { ICON } from './config';
import type { ProductImportanceProps } from './types';

export const ProductImportance = ({
    value,
    onChange,
}: ProductImportanceProps) => {
    return (
        <ChipLabel
            type="checkbox"
            isSelect={value}
            text="Важное"
            chipType="important"
            icon={ICON}
            onChange={e => {
                e.stopPropagation();
                onChange?.(!value);
            }}
        />
    );
};
