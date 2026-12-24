import type { IProduct } from '@entities/product';
import type { FilterValues } from '../model/types';
import { typeProductFilter } from './type-product-filter';
import { priorityProductFilter } from './priority-product-filter';

const filtersFn = [typeProductFilter, priorityProductFilter] as const;

export const productFiltration = (
    product: IProduct,
    filters: FilterValues,
): boolean => {
    for (const fn of filtersFn) {
        const result = fn(product, filters);
        if (!result) {
            return false;
        }
    }
    return true;
};
