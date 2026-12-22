import { useUnicTypes } from '@entities/product/lib/useUnicTypes';
import { Drawer } from '@mui/material';
import { Autocomplete } from '@shared/ui/autocomplete';
import { useModalHistory } from '@shared/lib';
import { useState } from 'react';
import type { ProductTypeDrawerProps } from './types';

export const ProductTypeDrawer = ({
    type,
    applyNewType,
    onClose,
    open,
}: ProductTypeDrawerProps) => {
    useModalHistory(onClose);
    const initType = type ?? '';
    const [localType, setLocalType] = useState<string>(initType);

    const productTypes = useUnicTypes();

    const handleConfirm = (type: string) => {
        if (type !== initType) {
            applyNewType?.(type);
        }
        setTimeout(onClose, 200);
    };
    return (
        <Drawer
            open={open}
            anchor="top"
            onClose={onClose}
            sx={{
                '& .MuiDrawer-paper': {
                    overflow: 'visible',
                },
            }}
        >
            <div className="p-2 flex flex-col">
                <Autocomplete
                    label="Тип продукта"
                    value={localType}
                    onChange={setLocalType}
                    onConfirm={handleConfirm}
                    options={productTypes}
                    isFocused
                />
            </div>
        </Drawer>
    );
};
