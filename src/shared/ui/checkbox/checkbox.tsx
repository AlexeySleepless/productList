import { useId } from 'react';
import type { CheckboxProps } from './types';
import { SvgIcon } from '../svgIcon';
import { checkboxConfig, CHECKED_PATH, DEFAULT_PATH } from './config';

export const CheckBox = ({
    checked,
    onChange,
    checkboxType = 'primary-alternative',
    size = 'l',
    name,
}: CheckboxProps) => {
    const id = useId();
    const path = checked ? CHECKED_PATH : DEFAULT_PATH;
    const classNames = checkboxConfig({ color: checkboxType, size });
    return (
        <label htmlFor={id} className={classNames}>
            <input
                id={id}
                type="checkbox"
                name={name}
                checked={checked}
                onChange={onChange}
                className="cursor-inherit absolute opacity-0 left-0 top-0 size-full"
            />
            <SvgIcon>{path}</SvgIcon>
        </label>
    );
};
