import type { ProductParams } from '../model/types';
import { CollapseProduct } from './collapse-product';
import { ProductLayout } from './product-layout';

export const Product = ({
    product,
    updateAction,
    infoUI,
    toggleAction,
    deleteAction,
}: ProductParams) => {
    if (infoUI) {
        return (
            <CollapseProduct
                product={product}
                updateAction={updateAction}
                toggleAction={toggleAction}
                deleteAction={deleteAction}
                infoUI={infoUI}
            />
        );
    }
    return (
        <ProductLayout
            product={product}
            updateAction={updateAction}
            toggleAction={toggleAction}
            deleteAction={deleteAction}
        />
    );
};
