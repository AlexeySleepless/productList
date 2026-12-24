import type { IProduct } from '@entities/product/model/types';

export interface ProductTypeAutocompleteProps {
    type?: IProduct['type'];
    applyNewType?: (arg: IProduct['type']) => void;
}
