import type { FilterPanelProps } from '../types';

export type FilterPanelButtonsProps = {
    onSave: () => void;
} & Pick<FilterPanelProps, 'onClose'> &
    Partial<Pick<FilterPanelProps, 'onReset'>>;
