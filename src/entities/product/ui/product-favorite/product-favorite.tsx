import { ChipLabel } from '@shared/ui/chip';
import { ICON } from './config';
import type { ProductFavoriteProps } from './types';

export const ProductFavorite = ({ value, onChange }: ProductFavoriteProps) => {
    return (
        <ChipLabel
            type="checkbox"
            isSelect={value}
            text="Любимое"
            chipType="favorite"
            icon={ICON}
            onChange={e => {
                e.stopPropagation();
                onChange?.(!value);
            }}
        />
    );
};
