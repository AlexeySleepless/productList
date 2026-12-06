import type { ProductsFilterProps } from '../model/types';

export type FilterPanelProps = ProductsFilterProps & {
    onClose: () => void;
    onReset: () => void;
};
