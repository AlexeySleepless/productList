import type { FilterKey } from '@features/products-filter/model/types';
import { TypeFilters } from '../type-filters';
import type { FilterPanelsConfig } from './types';
import { PriorityFilters } from '../priority-filter';
import { getSetChipInfo } from './helpers/get-set-chip-info';
import classes from './product-filters.module.css';
import { getPriorityChipInfo } from './helpers/get-priority-chip-info';

export const FILTERS_DATA: FilterPanelsConfig = {
    type: {
        shortName: 'Тип',
        title: 'Фильтры по типам',
        Component: TypeFilters,
        getChipInfo(set) {
            return getSetChipInfo(set, this.shortName);
        },
    },
    priority: {
        shortName: 'Приоритет',
        title: 'Фильтры по приоритету',
        getChipInfo(priorityFilters) {
            return getPriorityChipInfo(priorityFilters, this.shortName);
        },
        Component: PriorityFilters,
    },
};

export const FILTERS_ORDER: FilterKey[] = ['type', 'priority'];

const HEIGHT = '36px';
export const STYLE = { height: HEIGHT };
export const CHIP_SX = {
    height: HEIGHT,
    borderRadius: HEIGHT,
};
export const BUTTON_SX = {
    height: HEIGHT,
    width: HEIGHT,
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
};

export const CSS_VARS = `${classes.filtersVars} ${classes.zeroHeight}`;
export const ACTIVE_PANEL_CSS = classes.filtersContainer;
export const CHIP_CONTAINER_CSS = classes.chipContainer;
