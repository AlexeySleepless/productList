import { Search } from '@shared/ui/search';
import { useUnicTypes } from '@entities/product';
import { useState } from 'react';
import { isEqualSet, toggleSetUnit } from '@shared/lib';
import { matchType } from './helpers/search-type';
import { TypeFilter } from './entitites/type-filter';
import { getInitOrder } from './helpers/get-init-order';
import type { FilterPanelProps } from '../types';
import { FilterPanelButtons } from '../filter-panel-buttons';
import { CONTAINER_CSS } from './config';

export const TypeFilters = ({
    filters,
    setFilters,
    onClose,
    onReset,
}: FilterPanelProps) => {
    const productTypes = useUnicTypes();
    const [checkedTypes, setCheckedTypes] = useState<Set<string>>(
        filters.type || new Set(),
    );

    const [search, setSearch] = useState<string>('');
    const [initialTypesOrder] = useState(() =>
        getInitOrder(productTypes, checkedTypes),
    );

    const searchTypes = initialTypesOrder.filter(type =>
        matchType(search, type),
    );

    const applyNewData = () => {
        if (filters.type && isEqualSet(filters.type, checkedTypes)) {
            return;
        }
        if (!checkedTypes.size) {
            onReset();
            return;
        }
        const newFilterSet = new Set(checkedTypes);
        setFilters({ ...filters, type: newFilterSet });
    };

    return (
        <>
            <Search searchQuery={search} setQuery={setSearch} />
            <div className={CONTAINER_CSS}>
                {searchTypes.map(type => {
                    const checked = checkedTypes.has(type);
                    return (
                        <TypeFilter
                            key={type}
                            type={type}
                            checked={checked}
                            onClick={() => {
                                setCheckedTypes(prevSet =>
                                    toggleSetUnit(prevSet, type),
                                );
                            }}
                        />
                    );
                })}
            </div>
            <FilterPanelButtons
                onSave={applyNewData}
                onClose={onClose}
                onReset={filters.type ? onReset : undefined}
            />
        </>
    );
};
