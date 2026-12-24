import type {
    FilterKey,
    ProductsFilterProps,
} from '@features/products-filter/model/types';

export interface FilterChipProps extends ProductsFilterProps {
    onClick: () => void;
    filterKey: FilterKey;
}
