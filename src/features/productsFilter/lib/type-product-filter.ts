import type { IProduct } from '@entities/product';
import type { FilterValues } from '../model/types';

export const typeProductFilter = (
    product: IProduct,
    values: FilterValues,
): boolean => {
    const filterTypeValues = values.type;
    if (!(filterTypeValues && filterTypeValues.size)) {
        return true;
    }
    for (const filterType of filterTypeValues) {
        const compareType = product.type || '';
        if (filterType) {
            if (compareType === filterType) {
                return true;
            }
        }
    }
    return false;
};
