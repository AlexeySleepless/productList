export interface AutocompleteProps {
    value: string;
    onChange: (value: string) => void;
    onConfirm?: (value: string) => void;
    options: string[];
    label?: string;
    isFocused?: boolean;
}
