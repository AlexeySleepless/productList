import { TextField } from '@mui/material';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import type { AutocompleteProps } from './types';
import { handleEnterKey, useClickAway } from '@shared/lib';

export const Autocomplete = ({
    value,
    onChange,
    onConfirm,
    options,
    label,
    isFocused,
}: AutocompleteProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const rootRef = useRef<HTMLDivElement | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);

    useClickAway(rootRef, () => {
        setIsOpen(false);
    });

    useEffect(() => {
        if (!isFocused) {
            return;
        }
        const id = setTimeout(() => {
            setIsOpen(true);
            inputRef.current?.focus();
        }, 200);
        return () => {
            clearTimeout(id);
        };
    }, [isFocused]);

    const visibleOptions = options.filter(option => {
        const lowerOption = option.toLowerCase();
        const lowerValue = value.toLowerCase();
        return lowerOption.includes(lowerValue) && lowerOption !== lowerValue;
    });

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        onChange(event.target.value);
    };

    const confirm = (valueToConfirm: string) => {
        onConfirm?.(valueToConfirm);
        setIsOpen(false);
        inputRef.current?.blur();
    };

    const selectOption = (option: string) => {
        onChange(option);
        confirm(option);
    };

    const isVisible = isOpen && visibleOptions.length > 0;

    return (
        <div ref={rootRef} className="relative flex flex-col">
            <TextField
                label={label}
                value={value}
                focused={isVisible ? isVisible : undefined}
                onClick={() => {
                    setIsOpen(true);
                }}
                onChange={handleChange}
                onKeyDown={handleEnterKey(() => {
                    confirm(value);
                })}
                inputRef={inputRef}
            />
            {isVisible && (
                <ul className="absolute inset-x-0 top-full z-10 mt-1 max-h-60 overflow-y-auto rounded-md bg-primary shadow-paper">
                    {visibleOptions.map(option => (
                        <li key={option}>
                            <button
                                className="w-full cursor-pointer px-3 py-2 min-h-15 text-left text-primary hover:bg-entity-hover"
                                onClick={() => selectOption(option)}
                            >
                                {option}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
