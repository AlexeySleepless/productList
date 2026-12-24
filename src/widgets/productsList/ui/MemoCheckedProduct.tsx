import React from 'react';
import { BaseInteractionProduct } from './BaseInteractionProduct';
import { useSelectFromProducts } from '../model/useSelectFromProducts';
import type { IProductElementProps } from '../model/types';
import { useTriggerContext } from '../lib/triggerContext';
import { ProductLabel } from '@entities/product';
import { ToggleProductWrapper } from '@features/toggle-product';

export const MemoCheckedProduct: React.FunctionComponent<IProductElementProps> =
    React.memo(({ id }) => {
        const { triggerError } = useTriggerContext();
        const { product } = useSelectFromProducts(id);
        if (!product) {
            return null;
        }
        const updateAction = (
            <ToggleProductWrapper product={product} triggerError={triggerError}>
                <ProductLabel product={product} />
            </ToggleProductWrapper>
        );
        return (
            <BaseInteractionProduct
                product={product}
                updateAction={updateAction}
            />
        );
    });
