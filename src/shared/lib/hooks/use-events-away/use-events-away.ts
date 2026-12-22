import { useEffect, useRef, type RefObject } from 'react';

export function useEventsAway<K extends keyof DocumentEventMap>(
    ref: RefObject<HTMLElement | null>,
    onEventAway: (event: DocumentEventMap[K]) => void,
    events: readonly K[],
) {
    const savedCallback = useRef(onEventAway);
    useEffect(() => {
        savedCallback.current = onEventAway;
    }, [onEventAway]);
    useEffect(() => {
        const handler = (event: DocumentEventMap[K]) => {
            const { current: el } = ref;
            const isNotNode = !(event.target instanceof Node);
            if (isNotNode || (el && !el.contains(event.target))) {
                savedCallback.current(event);
            }
        };
        for (const eventName of events) {
            document.addEventListener(eventName, handler);
        }
        return () => {
            for (const eventName of events) {
                document.removeEventListener(eventName, handler);
            }
        };
    }, [events, ref]);
}
