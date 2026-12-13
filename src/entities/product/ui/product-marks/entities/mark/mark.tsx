import { markConfig } from './config';
import type { MarkProps } from './types';

export const Mark = ({ type }: MarkProps) => {
    const CSS = markConfig({ color: type });
    return <div className={CSS}></div>;
};
