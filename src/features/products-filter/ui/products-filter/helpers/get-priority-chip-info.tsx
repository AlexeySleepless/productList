import type { FilterValues } from '@features/products-filter/model/types';
import { FilterChipLabel } from '../entities/filter-chip-label';

export const getPriorityChipInfo = (
    data: FilterValues['priority'],
    shortName: string,
) => {
    const count: number = data ? Object.entries(data).length || 0 : 0;
    const label = <FilterChipLabel label={shortName} count={count} />;
    return { label, active: count !== 0 };
};
