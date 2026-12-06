import type { IProduct } from '@entities/product';
import type { Dispatch, SetStateAction } from 'react';

export type PriorityKeys = 'favorite' | 'important';

export interface FilterValues {
    type?: Set<string>;
    priority?: Partial<Pick<IProduct, PriorityKeys>>;
}

export type FilterKey = keyof FilterValues;

export interface ProductsFilterProps {
    filters: FilterValues;
    setFilters: Dispatch<SetStateAction<FilterValues | undefined>>;
}
