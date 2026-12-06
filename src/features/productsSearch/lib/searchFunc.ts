import type { IProduct } from '@entities/product';

export const searchFunc = (product: IProduct, searchQuery: string): boolean => {
    const lowerLabel = product.label.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();
    return lowerLabel.includes(lowerQuery);
};
