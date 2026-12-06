export type ChangeProperites<
    T extends object,
    M extends { [_K in keyof M]: _K extends keyof T ? unknown : never },
> = {
    [K in keyof T]: K extends keyof M ? M[K] : T[K];
};
