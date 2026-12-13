import { DefaultCheckBox } from '@shared/ui/checkBox';
import type { ToggleProductParams } from '../model/types';
import classes from './ToggleProduct.module.css';
import { useToggleProduct } from '../lib/use-toggle-product';

export const ToggleProduct = (params: ToggleProductParams) => {
    const { isChecked, onChange } = useToggleProduct(params);

    return (
        <DefaultCheckBox
            checked={isChecked}
            onChange={onChange}
            checkedClassName={classes.checked}
        />
    );
};
