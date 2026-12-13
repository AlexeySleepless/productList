import { useToggleProduct } from '@features/toggle-product/lib/use-toggle-product';
import type { ToggleProductWrapperProps } from './types';

export const ToggleProductWrapper = ({
    product,
    triggerError,
    children,
}: ToggleProductWrapperProps) => {
    const { onChange } = useToggleProduct({ product, triggerError });

    return (
        <div className="flex grow min-w" onClick={onChange}>
            {children}
        </div>
    );
};
