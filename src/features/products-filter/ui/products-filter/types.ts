import type {
    FilterKey,
    FilterValues,
} from '@features/products-filter/model/types';
import type { FilterPanelProps } from '../types';

export type ActiveKey = FilterKey | '';

interface ChipInfo {
    label: React.ReactNode;
    active: boolean;
}

export interface FilterPanelData<FilterType> {
    shortName: string;
    title: string;
    Component: React.ComponentType<FilterPanelProps> | null;
    getChipInfo: (arg: FilterType) => ChipInfo;
}

export type FilterPanelsConfig = {
    [K in FilterKey]: FilterPanelData<FilterValues[K]>;
};
