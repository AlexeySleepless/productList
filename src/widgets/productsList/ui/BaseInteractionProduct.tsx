import { Product, type ProductParams } from '@entities/product';
import { DeleteProduct } from '@features/deleteProduct';
import { ToggleProduct } from '@features/toggle-product';
import { useTriggerContext } from '../lib/triggerContext';

export const BaseInteractionProduct = ({
    product,
    updateAction,
    infoUI,
}: Omit<ProductParams, 'deleteAction' | 'toggleAction'>) => {
    const { triggerConfirm, triggerError } = useTriggerContext();
    const deleteAction = (
        <DeleteProduct
            triggerConfirm={triggerConfirm}
            triggerError={triggerError}
            product={product}
        />
    );

    const toggleAction = (
        <ToggleProduct triggerError={triggerError} product={product} />
    );
    return (
        <Product
            product={product}
            updateAction={updateAction}
            toggleAction={toggleAction}
            deleteAction={deleteAction}
            infoUI={infoUI}
        />
    );
};
