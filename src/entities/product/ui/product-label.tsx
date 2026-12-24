import { cx } from 'class-variance-authority';
import type { IProduct } from '../model/types';

interface IProductLabelProps {
    product: IProduct;
}

export const ProductLabel: React.FunctionComponent<IProductLabelProps> = ({
    product,
}) => {
    const { label, isChecked } = product;
    const classNames = cx('my-1 w-full select-none wrap-break-word', {
        ['text-gray-500 line-through']: isChecked,
    });
    return (
        <div className="flex grow items-center w-full">
            <div className={classNames}>{label}</div>
        </div>
    );
};
