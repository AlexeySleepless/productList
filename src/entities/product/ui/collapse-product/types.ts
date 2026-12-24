import type { ProductParams } from '@entities/product/model/types';

export type CollapseProductProps = Omit<ProductParams, 'infoUI'> & {
    infoUI: React.ReactNode;
};
