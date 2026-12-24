import { CheckBox } from '@shared/ui/checkbox';
import type { TypeFilterProps } from './type';
import { emptyType } from '../../config';
import { CHECKED_CSS, UNCHECKED_CSS } from './config';

export const TypeFilter = ({ type, checked, onClick }: TypeFilterProps) => {
    const classNames = checked ? CHECKED_CSS : UNCHECKED_CSS;
    return (
        <div key={type} className={classNames} onClick={onClick}>
            {type || emptyType}
            <CheckBox
                checked={checked}
                checkboxType={checked ? 'primary' : 'secondary'}
                size="m"
            />
        </div>
    );
};
