//import { Tune } from '@mui/icons-material';
import { useState } from 'react';
import type { FilterKey, ProductsFilterProps } from '../../model/types';
import { FilterDrawer } from './../filter-drawer';
import {
    ACTIVE_PANEL_CSS,
    CHIP_CONTAINER_CSS,
    CSS_VARS,
    FILTERS_DATA,
    FILTERS_ORDER,
    STYLE,
} from './config';
import type { ActiveKey } from './types';
import { ActivePanel } from './entities/active-panel';
import { FilterChip } from './entities/filter-chip';

export const ProductsFilter = ({
    filters,
    setFilters,
}: ProductsFilterProps) => {
    const [open, setOpen] = useState(false);
    const [activeKey, setActiveKey] = useState<ActiveKey>('');
    const showFilters = (key: FilterKey) => {
        setActiveKey(key);
        setOpen(true);
    };

    const onClose = () => {
        setActiveKey('');
        setOpen(false);
    };

    const title = activeKey ? FILTERS_DATA[activeKey]?.title : '';
    return (
        <div>
            <div className={CHIP_CONTAINER_CSS} style={STYLE}>
                {/* Общая панель фильтрации и сортировки на будущее */}
                {/* <IconButton sx={BUTTON_SX}>
                    <Tune />
                </IconButton> */}
                {FILTERS_ORDER.map(filterKey => (
                    <FilterChip
                        key={filterKey}
                        filterKey={filterKey}
                        onClick={() => {
                            showFilters(filterKey);
                        }}
                        filters={filters}
                        setFilters={setFilters}
                    />
                ))}
            </div>
            <div className={CSS_VARS}>
                <FilterDrawer open={open} title={title} onClose={onClose}>
                    <div className={ACTIVE_PANEL_CSS}>
                        <ActivePanel
                            activeKey={activeKey}
                            filters={filters}
                            setFilters={setFilters}
                            onClose={onClose}
                        />
                    </div>
                </FilterDrawer>
            </div>
        </div>
    );
};
