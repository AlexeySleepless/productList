import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Close, Search as SearchIcon } from '@mui/icons-material';
import { useState, type ChangeEvent } from 'react';
import { useDebounce } from '@shared/lib';
import type { SearchProps } from './types';

export const Search = ({
    searchQuery,
    setQuery,
    debounceTime = 100,
}: SearchProps) => {
    const [uiQuery, setUiQuery] = useState<string>(searchQuery);
    const debounceSetQuery = useDebounce(setQuery, debounceTime);

    const setNewQuery = (searchQuery: string): void => {
        setUiQuery(searchQuery);
        debounceSetQuery(searchQuery);
    };
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const searchQuery = event.target.value;
        setNewQuery(searchQuery);
    };
    const clearSearch = () => {
        setNewQuery('');
    };
    return (
        <TextField
            label="Поиск"
            variant="outlined"
            fullWidth
            value={uiQuery}
            onChange={handleChange}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                    endAdornment: searchQuery && (
                        <InputAdornment position="end">
                            <IconButton
                                onClick={clearSearch}
                                edge="end"
                                aria-label="очистить поиск"
                            >
                                <Close />
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
};
