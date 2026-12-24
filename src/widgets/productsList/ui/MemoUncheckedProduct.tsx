import { ProductLabel } from '@entities/product';
import { UpdateWrapper } from '@features/updateProduct';
import React from 'react';
import { BaseInteractionProduct } from './BaseInteractionProduct';
import { useSelectFromProducts } from '../model/useSelectFromProducts';
import type { IProductElementProps } from '../model/types';
import { useTriggerContext } from '../lib/triggerContext';
import { UpdateProductType } from '@features/updateProductType';
import { UpdateProductImportant } from '@features/updateProductImportant';
import { UpdateProductFavorite } from '@features/updateProductFavorite';

export const MemoUncheckedProduct = React.memo(
    ({ id }: IProductElementProps) => {
        const { triggerError } = useTriggerContext();
        const { product } = useSelectFromProducts(id);
        if (!product) {
            return null;
        }
        const updateAction = (
            <UpdateWrapper product={product} onError={triggerError}>
                <ProductLabel product={product} />
            </UpdateWrapper>
        );

        const infoUI = (
            <div className="flex gap-2.5 flex-wrap p-3">
                <UpdateProductImportant
                    triggerError={triggerError}
                    product={product}
                />
                <UpdateProductFavorite
                    triggerError={triggerError}
                    product={product}
                />
                <UpdateProductType
                    triggerError={triggerError}
                    product={product}
                />
            </div>
        );

        return (
            <BaseInteractionProduct
                product={product}
                updateAction={updateAction}
                infoUI={infoUI}
            />
        );
    },
);
