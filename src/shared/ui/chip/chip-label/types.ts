import type { BaseChipProps } from '../types';

type ControlLabel = Pick<
    React.InputHTMLAttributes<HTMLInputElement>,
    'onChange'
>;

type BaseChipLabelProps = ControlLabel & BaseChipProps;

export type ChipLabelProps =
    | ({
          type: 'checkbox';
          name?: string;
      } & BaseChipLabelProps)
    | ({
          type: 'radio';
          name: string;
      } & BaseChipLabelProps);
