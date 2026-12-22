import { useState } from 'react';
import { ChipButton } from '@shared/ui/chip';
import type { ProductTypeAutocompleteProps } from './types';
import { ProductTypeDrawer } from './entities/product-type-drawer/product-type-drawer';

export const ProductTypeAutocomplete = ({
    type,
    applyNewType,
}: ProductTypeAutocompleteProps) => {
    const [open, setOpen] = useState<boolean>(false);

    const closeFn = () => {
        setOpen(false);
    };

    return (
        <>
            <ChipButton
                chipType="primary"
                text={type || 'Тип не установлен'}
                isSelect={Boolean(type)}
                onClick={() => {
                    setOpen(true);
                }}
            />
            <ProductTypeDrawer
                open={open}
                onClose={closeFn}
                type={type}
                applyNewType={applyNewType}
            />
        </>
    );
};
