import type { IProduct } from '@entities/product';

export const checkedSplit = (order: IProduct[]): [IProduct[], IProduct[]] => {
    const checked: IProduct[] = [];
    const uncheked: IProduct[] = [];

    for (const product of order) {
        if (product.isChecked) {
            checked.push(product);
        } else {
            uncheked.push(product);
        }
    }

    return [checked, uncheked];
};
