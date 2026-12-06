import type {
    FilterKey,
    ProductsFilterProps,
} from '@features/productsFilter/model/types';

export interface FilterChipProps extends ProductsFilterProps {
    onClick: () => void;
    filterKey: FilterKey;
}
