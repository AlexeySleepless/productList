import { DefaultCheckBox } from '@shared/ui/checkBox';
import type { TypeFilterProps } from './type';
import { emptyType } from '../../config';
import {
    CHECKED_BOX,
    CHECKED_CSS,
    UNCHECKED_BOX,
    UNCHECKED_CSS,
} from './config';

export const TypeFilter = ({ type, checked, onClick }: TypeFilterProps) => {
    const classNames = checked ? CHECKED_CSS : UNCHECKED_CSS;
    return (
        <div key={type} className={classNames} onClick={onClick}>
            {type || emptyType}
            <DefaultCheckBox
                className={UNCHECKED_BOX}
                checkedClassName={CHECKED_BOX}
                checked={checked}
            />
        </div>
    );
};
