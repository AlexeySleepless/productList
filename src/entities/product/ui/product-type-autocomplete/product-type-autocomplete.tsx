import { ChipButton } from '@shared/ui/chip';
import type { ProductTypeAutocompleteProps } from './types';
import { ProductTypeDrawer } from './entities/product-type-drawer';
import { showModal } from '@shared/lib';

export const ProductTypeAutocomplete = ({
    type,
    applyNewType,
}: ProductTypeAutocompleteProps) => {
    const onClick = async () => {
        const payload = await showModal<string>(
            ({ onSubmit, onDismiss, open }) => (
                <ProductTypeDrawer
                    open={open}
                    onClose={() => {
                        onDismiss();
                    }}
                    type={type}
                    applyNewType={type => {
                        onSubmit(type);
                    }}
                />
            ),
        );
        if (payload.action !== 'submit') {
            return;
        }
        applyNewType?.(payload.value);
    };

    return (
        <ChipButton
            chipType="primary"
            text={type || 'Тип не установлен'}
            isSelect={Boolean(type)}
            onClick={onClick}
        />
    );
};
