import type { FilterKey, ProductsFilterProps } from '../model/types';

export const resetFilter = (
    setFilters: ProductsFilterProps['setFilters'],
    key: FilterKey,
) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setFilters(({ [key]: value, ...filters } = {}) => filters);
};
