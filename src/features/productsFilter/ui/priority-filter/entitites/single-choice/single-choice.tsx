import { Chip, Stack } from '@mui/material';
import type { SingleChoiceProps } from './types';
import { CHECKED_CHIP_PROPS, CHIP_SX, DEFAULT_CHIP_PROPS } from './config';

export const SingleChoice = <T,>({
    value: externalValue,
    options,
    onChange,
}: SingleChoiceProps<T>) => {
    return (
        <Stack direction="row" spacing={1}>
            {options.map(({ label, value }) => {
                const selected = value === externalValue;
                const uiProps = selected
                    ? CHECKED_CHIP_PROPS
                    : DEFAULT_CHIP_PROPS;
                return (
                    <Chip
                        sx={CHIP_SX}
                        key={label}
                        label={label}
                        size="medium"
                        clickable
                        color={uiProps.color}
                        variant={uiProps.variant}
                        onClick={() => {
                            onChange(value);
                        }}
                    />
                );
            })}
        </Stack>
    );
};
