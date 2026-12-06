import { Box } from '@mui/material';
import type { FilterChipLabelProps } from './types';
import { getAvatarSx, LABEL_CSS } from './config';

export const FilterChipLabel = ({ label, count }: FilterChipLabelProps) => {
    if (!count) {
        return label;
    }
    return (
        <span className={LABEL_CSS}>
            {label}
            <Box sx={getAvatarSx}>{count}</Box>
        </span>
    );
};
