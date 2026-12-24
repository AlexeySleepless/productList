type CheckboxType = 'primary' | 'primary-alternative' | 'secondary';
type Size = 'm' | 'l';

export interface CheckboxProps
    extends Pick<
        React.InputHTMLAttributes<HTMLInputElement>,
        'onChange' | 'name' | 'checked'
    > {
    checkboxType?: CheckboxType;
    size?: Size;
}
