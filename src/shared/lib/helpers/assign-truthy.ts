export const assignTruthy = <T extends object, K extends keyof T>(
    source: T,
    destination: T,
    key: K,
) => {
    const value = source[key];
    if (value) {
        destination[key] = value;
    }
};
