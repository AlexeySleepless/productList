import { useProductMutation } from '@entities/product';
import type { ToggleProductParams } from '../model/types';

export const useToggleProduct = ({
    product,
    triggerError,
}: ToggleProductParams) => {
    const { isChecked } = product;
    const errorMessage = `Произошла ошибка при смене статуса продукта- ${product.label}`;
    const applyNewFlag = useProductMutation(
        product,
        'isChecked',
        triggerError,
        errorMessage,
    );
    const onChange = (
        event:
            | React.ChangeEvent<HTMLInputElement>
            | React.MouseEvent<HTMLElement>,
    ) => {
        event.stopPropagation();
        applyNewFlag(!isChecked);
    };

    return { isChecked, onChange };
};
