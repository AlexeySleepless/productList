export interface SearchProps {
    searchQuery: string;
    setQuery: (newQuery: string) => void;
    debounceTime?: number;
}
