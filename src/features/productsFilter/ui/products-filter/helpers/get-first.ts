export const getFirst = (set?: Set<string>): string => {
    const first = set?.values?.()?.next?.().value;
    if (first === '') {
        return 'Без типа';
    }
    return first || '';
};
