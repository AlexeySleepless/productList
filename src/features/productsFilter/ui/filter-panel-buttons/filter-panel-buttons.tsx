import { Button, type ButtonProps } from '@mui/material';
import type { FilterPanelButtonsProps } from './types';
import { CONTAINER_CSS } from './config';

export const FilterPanelButtons = ({
    onSave,
    onClose,
    onReset,
}: FilterPanelButtonsProps) => {
    const buttonsConfig: ButtonProps[] = [
        {
            variant: 'contained',
            children: 'Сохранить',
            onClick: onSave,
        },
        {
            variant: 'outlined',
            children: 'Сбросить',
            onClick: onReset,
        },
    ];
    return (
        <>
            <div className={CONTAINER_CSS}>
                {buttonsConfig.map(({ variant, onClick, children }, index) => (
                    <Button
                        key={index}
                        variant={variant}
                        onClick={event => {
                            onClick?.(event);
                            onClose();
                        }}
                    >
                        {children}
                    </Button>
                ))}
            </div>
        </>
    );
};
