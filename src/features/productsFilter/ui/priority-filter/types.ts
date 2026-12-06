import type {
    FilterValues,
    PriorityKeys,
} from '@features/productsFilter/model/types';
import type { Option } from './entitites/single-choice';

export type PriorityOptions = Option<boolean | undefined>[];

export interface PriorityFilterConfig {
    key: PriorityKeys;
    label: string;
    options: PriorityOptions;
}

export type PriorityFilterValues = Required<FilterValues>['priority'];
