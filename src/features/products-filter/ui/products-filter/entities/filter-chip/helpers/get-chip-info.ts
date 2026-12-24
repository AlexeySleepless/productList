import type {
    FilterKey,
    FilterValues,
} from '@features/products-filter/model/types';
import { FILTERS_DATA } from '../../../config';

export const getChipInfo = <K extends FilterKey>(
    filters: FilterValues,
    filterKey: K,
) => {
    const currentFilterData = filters[filterKey];
    const chipInfo = FILTERS_DATA[filterKey]?.getChipInfo(currentFilterData);
    return chipInfo;
};
