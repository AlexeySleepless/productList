import { useEffect } from 'react';

export function useModalHistory(onClose: () => void) {
    useEffect(() => {
        // Добавляем текущее состояние в историю принудительно
        window.history.pushState(null, '', window.location.href);

        const handlePopState = () => {
            // При нажатии «Назад» снова пишем текущий URL в историю, оставаясь на месте
            window.history.pushState(null, '', window.location.href);
            onClose?.();
        };

        window.addEventListener('popstate', handlePopState);

        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);
}
