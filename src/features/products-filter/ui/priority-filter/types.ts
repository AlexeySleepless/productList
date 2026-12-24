import type {
    FilterValues,
    PriorityKeys,
} from '@features/products-filter/model/types';
import type { Option } from './entitites/single-choice';
import type { SingleChoiceProps } from './entitites/single-choice/types';

export type PriorityOptions = Option<boolean | undefined>[];

export interface PriorityFilterConfig
    extends Pick<SingleChoiceProps, 'chipType'> {
    key: PriorityKeys;
    label: string;
    options: PriorityOptions;
}

export type PriorityFilterValues = Required<FilterValues>['priority'];
