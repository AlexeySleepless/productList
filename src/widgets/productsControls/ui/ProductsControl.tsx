import { ProductsSearch } from '@features/productsSearch';
import { useAppDispatch, useAppSelector } from '@shared/lib/store';
import { productsControlSlice } from '../model/productsControlReducer';
import { ProductsFilter } from '@features/products-filter';

export const ProductsControl: React.FunctionComponent = () => {
    const searchQuery = useAppSelector(
        state => state.productsControlReducer.searchQuery,
    );
    const filters = useAppSelector(
        state => state.productsControlReducer.filters,
    );
    const { setSearchQuery, setFilters } = productsControlSlice.actions;
    const dispatch = useAppDispatch();
    return (
        <>
            <ProductsSearch
                searchQuery={searchQuery}
                setQuery={newQuery => dispatch(setSearchQuery(newQuery))}
            />
            <ProductsFilter
                filters={filters}
                setFilters={payload => {
                    const newFilters =
                        typeof payload === 'function'
                            ? payload(filters)
                            : payload;
                    dispatch(setFilters(newFilters ?? {}));
                }}
            />
        </>
    );
};
