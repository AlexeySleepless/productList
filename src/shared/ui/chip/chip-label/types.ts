import type { BaseChipProps } from '../types';

type ControlLabel = Pick<
    React.InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'name'
>;

type BaseChipLabelProps = ControlLabel & BaseChipProps;

export type ChipLabelProps =
    | ({
          type: 'checkbox';
      } & BaseChipLabelProps)
    | ({
          type: 'radio';
      } & BaseChipLabelProps);
