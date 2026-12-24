import type { ToggleProductParams } from '../model/types';
import { useToggleProduct } from '../lib/use-toggle-product';
import { CheckBox } from '@shared/ui/checkbox';

export const ToggleProduct = (params: ToggleProductParams) => {
    const { isChecked, onChange } = useToggleProduct(params);

    return (
        <CheckBox
            checked={isChecked}
            onChange={onChange}
            checkboxType={isChecked ? 'secondary' : 'primary-alternative'}
        />
    );
};
