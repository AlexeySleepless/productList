import { Box, IconButton, InputBase, Paper } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { getIconSx, PAPER_SX, SEARCH_INPUT_PROPS, SEARCH_SX } from './config';
import type { ProductsSearchProps } from './types';
import { useState, type ChangeEvent } from 'react';
import { useDebounce } from '@shared/lib';

export const ProductsSearch = ({
    searchQuery: initialQuery,
    setQuery,
}: ProductsSearchProps) => {
    const [uiQuery, setUiQuery] = useState<string>(initialQuery);
    const debounceSetQuery = useDebounce(setQuery, 100);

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
        <Paper elevation={2} sx={PAPER_SX}>
            <Box sx={getIconSx}>
                <SearchIcon />
            </Box>
            <InputBase
                sx={SEARCH_SX}
                placeholder="Поиск"
                inputProps={SEARCH_INPUT_PROPS}
                value={uiQuery}
                onChange={handleChange}
            />
            <IconButton aria-label="очистить поиск" onClick={clearSearch}>
                <CloseIcon />
            </IconButton>
        </Paper>
    );
};
