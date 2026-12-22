import { type KeyboardEvent } from 'react';

export const handleEnterKey =
    (action?: () => void) =>
    <T extends HTMLElement>(event: KeyboardEvent<T>) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            action?.();
        }
    };
