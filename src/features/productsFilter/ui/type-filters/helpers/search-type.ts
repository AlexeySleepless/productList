import { emptyType } from '../config';

export const matchType = (searchQuery: string, type: string): boolean => {
    const lowerType = type ? type.toLowerCase() : emptyType.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();
    return lowerType.includes(lowerQuery);
};
