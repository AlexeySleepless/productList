export type ChipType = 'important' | 'favorite' | 'primary';

export interface BaseChipProps {
    chipType?: ChipType;
    text: string;
    icon?: React.ReactNode;
    isSelect?: boolean;
}
