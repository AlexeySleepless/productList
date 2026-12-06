import type { FilterPanelProps } from '../types';
import { FilterPanelButtons } from '../filter-panel-buttons';
import { CONTAINER_CSS, FILTER_CONFIG } from './config';
import { Box, Stack, Typography } from '@mui/material';
import { SingleChoice } from './entitites/single-choice';
import type { PriorityKeys } from '@features/productsFilter/model/types';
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
            <div className={CONTAINER_CSS}>
                <Stack direction="column" spacing={4}>
                    {FILTER_CONFIG.map(({ key, label, options }) => {
                        return (
                            <Box key={key}>
                                <Typography variant="subtitle2">
                                    {label}
                                </Typography>
                                <SingleChoice
                                    options={options}
                                    value={current[key]}
                                    onChange={value => {
                                        handleToggle(key, value);
                                    }}
                                />
                            </Box>
                        );
                    })}
                </Stack>
            </div>
            <FilterPanelButtons
                onSave={applyNewData}
                onClose={onClose}
                onReset={filters.priority ? onReset : undefined}
            />
        </>
    );
};
