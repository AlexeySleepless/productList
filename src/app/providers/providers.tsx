import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { setupStore } from '../store';
import type React from 'react';

interface IProviders {
    readonly children: ReactNode;
}
const store = setupStore();
export const Providers: React.FunctionComponent<IProviders> = ({
    children,
}) => {
    return <Provider store={store}>{children}</Provider>;
};
