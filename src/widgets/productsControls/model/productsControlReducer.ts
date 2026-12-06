import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IControls } from './types';
import { assignTruthy } from '@shared/lib';

const initialState: IControls = {
    searchQuery: '',
    filters: {},
};

export const productsControlSlice = createSlice({
    name: 'productsControl',
    initialState,
    reducers: {
        setSearchQuery(state, action: PayloadAction<string>) {
            state.searchQuery = action.payload.trim();
        },
        setFilters(state, action: PayloadAction<IControls['filters']>) {
            const newFilters: IControls['filters'] = {};
            const potentialFilters = action.payload;
            const filterKeys = Object.keys(potentialFilters) as Array<
                keyof IControls['filters']
            >;
            for (const key of filterKeys) {
                assignTruthy(potentialFilters, newFilters, key);
            }
            state.filters = newFilters;
        },
    },
});

export const productsControlReducer = productsControlSlice.reducer;
