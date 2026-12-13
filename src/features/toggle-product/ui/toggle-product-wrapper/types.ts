import type { ToggleProductParams } from '@features/toggle-product/model/types';

export interface ToggleProductWrapperProps extends ToggleProductParams {
    children: React.ReactNode;
}
