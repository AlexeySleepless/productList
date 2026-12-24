export interface FilterDrawerProps {
    children?: React.ReactNode;
    open: boolean;
    onClose: () => void;
    title?: string;
}
