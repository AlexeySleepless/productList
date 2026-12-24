import { ChipLabel } from '@shared/ui/chip';
import type { SingleChoiceProps } from './types';

export const SingleChoice = <T,>({
    value: externalValue,
    options,
    onChange,
    chipType,
    name,
}: SingleChoiceProps<T>) => {
    return (
        <div className="flex gap-1 flex-wrap">
            {options.map(({ label, value }) => {
                const selected = value === externalValue;
                return (
                    <ChipLabel
                        type="radio"
                        chipType={chipType}
                        key={label}
                        name={name}
                        text={label}
                        isSelect={selected}
                        onChange={() => {
                            onChange(value);
                        }}
                    />
                );
            })}
        </div>
    );
};
