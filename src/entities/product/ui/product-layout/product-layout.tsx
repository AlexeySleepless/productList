import { ProductLabel } from '../productLabel/ProductLabel';
import { ProductMarks } from '../product-marks';
import { PRODUCT_CSS } from './config';
import type { ProductLayoutProps } from './types';

export const ProductLayout = ({
    product,
    updateAction,
    deleteAction,
    toggleAction,
    infoUI,
}: ProductLayoutProps) => {
    const readyTexField = updateAction || <ProductLabel product={product} />;
    return (
        <li className="relative shadow-item">
            {product.isChecked || <ProductMarks product={product} />}
            <div className={PRODUCT_CSS}>
                {toggleAction}
                {readyTexField}
                {infoUI?.showAction}
                {deleteAction}
            </div>
            {infoUI?.info}
        </li>
    );
};
