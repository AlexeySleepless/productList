export const getInitOrder = (types: string[], checkedTypes: Set<string>) => {
    //добавляем пустое значение типа здесь
    return ['', ...types].sort(
        (a, b) => +checkedTypes.has(b) - +checkedTypes.has(a),
    );
};
