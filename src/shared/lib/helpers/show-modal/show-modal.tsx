import { createRoot } from 'react-dom/client';
import { withResolvers } from '../with-resolvers';
import type { Payload, RenderFn } from './types';
import { Providers } from '@app/providers';

const WAIT_BEFORE_DESTROY = 300;

export const showModal = <T,>(renderFn: RenderFn<T>) => {
    const node = document.createElement('div');
    document.body.append(node);
    const { promise, resolve, reject } = withResolvers<Payload<T>>();
    const modalRoot = createRoot(node, {
        onUncaughtError: error => {
            reject(String(error));
        },
    });

    const destroy = () => {
        modalRoot.unmount();
        node.remove();
    };

    const onSubmit = (value: T) => {
        resolve({
            action: 'submit',
            value,
        });
    };

    const onDismiss = (reason?: string) => {
        resolve({
            action: 'dismiss',
            reason,
        });
    };

    const renderModal = (open: boolean) => {
        modalRoot.render(
            <Providers>
                {renderFn({
                    onSubmit,
                    onDismiss,
                    open,
                })}
            </Providers>,
        );
    };
    renderModal(true);

    const safePromise: Promise<Payload<T>> = promise.catch(reason => ({
        action: 'error',
        reason,
    }));

    promise
        .then(() => {
            renderModal(false);
            return new Promise<void>(res => {
                setTimeout(() => {
                    res();
                }, WAIT_BEFORE_DESTROY);
            });
        })
        .catch(error => {
            console.warn(error);
        })
        .finally(() => {
            destroy();
        });

    return safePromise;
};
