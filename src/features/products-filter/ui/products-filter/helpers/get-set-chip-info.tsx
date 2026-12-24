import { FilterChipLabel } from '../entities/filter-chip-label';
import { getFirst } from './get-first';

export const getSetChipInfo = (
    set: Set<string> | undefined,
    shortName: string,
) => {
    const count: number = set?.size || 0;
    const label =
        count === 1 ? (
            getFirst(set)
        ) : (
            <FilterChipLabel label={shortName} count={count} />
        );
    return { label, active: count !== 0 };
};
