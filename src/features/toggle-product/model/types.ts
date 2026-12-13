import type { IProduct } from '@entities/product';

export interface ToggleProductParams {
    product: IProduct;
    triggerError?: (arg: string) => void;
}
