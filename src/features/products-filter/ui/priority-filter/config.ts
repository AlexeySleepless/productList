import type { PriorityFilterConfig, PriorityOptions } from './types';

const ImportantOptions: PriorityOptions = [
    {
        value: true,
        label: 'Важные',
    },
    {
        value: false,
        label: 'Стандартные',
    },
    {
        value: undefined,
        label: 'Не выбрано',
    },
];
const FavoriteOptions: PriorityOptions = [
    {
        value: true,
        label: 'Любимые',
    },
    {
        value: false,
        label: 'Обычные',
    },
    {
        value: undefined,
        label: 'Не выбрано',
    },
];

export const FILTER_CONFIG: PriorityFilterConfig[] = [
    {
        key: 'important',
        label: 'Избранное',
        options: ImportantOptions,
        chipType: 'important',
    },
    {
        key: 'favorite',
        label: 'Любимое',
        options: FavoriteOptions,
        chipType: 'favorite',
    },
];
