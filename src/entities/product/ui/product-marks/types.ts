import type { ProductParams } from '@entities/product/model/types';

export type MarkValue = 'important' | 'favorite';

export type ProductMarksProps = Pick<ProductParams, 'product'>;
