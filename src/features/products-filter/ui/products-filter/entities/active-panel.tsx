import type { ActiveKey } from '../types';
import { FILTERS_DATA } from '../config';
import type { FilterPanelProps } from '../../types';
import { resetFilter } from '@features/products-filter/lib/reset-filter';

export const ActivePanel = ({
    activeKey,
    filters,
    setFilters,
    onClose,
}: Omit<{ activeKey: ActiveKey } & FilterPanelProps, 'onReset'>) => {
    if (!activeKey) {
        return null;
    }
    const СhoisenFilterGroup = FILTERS_DATA[activeKey];
    if (!(СhoisenFilterGroup && СhoisenFilterGroup.Component)) {
        return null;
    }
    return (
        <СhoisenFilterGroup.Component
            filters={filters}
            setFilters={setFilters}
            onClose={onClose}
            onReset={() => {
                console.log('reset', activeKey);
                resetFilter(setFilters, activeKey);
            }}
        />
    );
};
