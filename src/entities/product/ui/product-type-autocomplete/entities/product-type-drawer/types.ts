import type { ProductTypeAutocompleteProps } from '../../types';

export interface ProductTypeDrawerProps extends ProductTypeAutocompleteProps {
    onClose: () => void;
    open: boolean;
}
