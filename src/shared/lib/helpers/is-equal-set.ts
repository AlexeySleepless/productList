export function isEqualSet<T>(
    set: ReadonlySet<T>,
    compareSet: ReadonlySet<T>,
): boolean {
    if (set === compareSet) return true;
    if (set.size !== compareSet.size) return false; // Ранний выход

    for (const item of set) {
        if (!compareSet.has(item)) return false;
    }
    return true;
}
