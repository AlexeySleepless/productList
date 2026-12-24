import type { BaseChipProps } from '../types';

export interface ChipButtonProps extends BaseChipProps {
    onClick: React.MouseEventHandler<HTMLButtonElement>;
}
