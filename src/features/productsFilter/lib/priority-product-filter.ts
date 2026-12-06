import type { IProduct } from '@entities/product';
import type { FilterValues, PriorityKeys } from '../model/types';

export const priorityProductFilter = (
    product: IProduct,
    values: FilterValues,
): boolean => {
    const filterPriorityValues = values.priority;
    if (!filterPriorityValues) {
        return true;
    }
    const keys = Object.keys(filterPriorityValues) as PriorityKeys[];
    console.log(product.label);
    for (const priorityKey of keys) {
        const compareProperty = product[priorityKey];
        const XOR =
            Number(compareProperty) ^ Number(filterPriorityValues[priorityKey]);
        if (XOR) {
            return false;
        }
    }
    return true;
};
