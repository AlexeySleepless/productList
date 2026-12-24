import { Chip, type ChipProps } from '@mui/material';
import { CHIP_SX } from '../../config';
import Add from '@mui/icons-material/Add';
import type { FilterChipProps } from './types';
import { getChipInfo } from './helpers/get-chip-info';
import { resetFilter } from '@features/products-filter/lib/reset-filter';
import { LABEL_CSS } from './config';

export const FilterChip = ({
    filterKey,
    onClick,
    filters,
    setFilters,
}: FilterChipProps) => {
    const { label, active } = getChipInfo(filters, filterKey) ?? {};
    const dinamicProps: ChipProps = active
        ? {
              onDelete: () => {
                  resetFilter(setFilters, filterKey);
              },
              color: 'primary',
          }
        : {
              icon: <Add />,
          };

    const labelContainer = <div className={LABEL_CSS}>{label}</div>;
    return (
        <Chip
            label={labelContainer}
            onClick={onClick}
            sx={CHIP_SX}
            {...dinamicProps}
        />
    );
};
