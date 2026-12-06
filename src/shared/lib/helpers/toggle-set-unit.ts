export const toggleSetUnit = <T>(set: Set<T>, unit: T) => {
    const newSet = new Set(set);
    if (newSet.has(unit)) {
        newSet.delete(unit);
    } else {
        newSet.add(unit);
    }
    return newSet;
};
