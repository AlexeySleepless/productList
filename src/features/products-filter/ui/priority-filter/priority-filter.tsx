import type { FilterPanelProps } from '../types';
import { FilterPanelButtons } from '../filter-panel-buttons';
import { FILTER_CONFIG } from './config';
import { SingleChoice } from './entitites/single-choice';
import type { PriorityKeys } from '@features/products-filter/model/types';
import { useState } from 'react';
import type { PriorityFilterValues } from './types';

export const PriorityFilters = ({
    filters,
    setFilters,
    onClose,
    onReset,
}: FilterPanelProps) => {
    const [current, setCurrent] = useState<PriorityFilterValues>(
        filters.priority ?? {},
    );
    const handleToggle = (key: PriorityKeys, value?: boolean) => {
        if (current[key] === value) {
            return;
        }
        setCurrent(prev => ({
            ...prev,
            // если кликнули по уже выбранному значению — снимаем выбор
            [key]: value,
        }));
    };
    const applyNewData = () => {
        const filteredEntries = Object.entries(current).filter(
            pair => typeof pair[1] !== 'undefined',
        );
        if (!filteredEntries.length) {
            onReset();
            return;
        }
        setFilters({
            ...filters,
            priority: Object.fromEntries(filteredEntries),
        });
    };
    return (
        <>
            <div className="flex-grow">
                <div className="flex flex-col gap-4">
                    {FILTER_CONFIG.map(({ key, label, options, chipType }) => {
                        return (
                            <div key={key} className="flex flex-col gap-1">
                                <span className="font-medium text-base leading-norma">
                                    {label}
                                </span>
                                <SingleChoice
                                    options={options}
                                    value={current[key]}
                                    onChange={value => {
                                        handleToggle(key, value);
                                    }}
                                    chipType={chipType}
                                    name={key}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
            <FilterPanelButtons
                onSave={applyNewData}
                onClose={onClose}
                onReset={filters.priority ? onReset : undefined}
            />
        </>
    );
};
