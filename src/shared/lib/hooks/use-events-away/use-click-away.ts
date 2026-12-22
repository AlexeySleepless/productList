import { type RefObject } from 'react';
import { useEventsAway } from './use-events-away';
import type { ClickEvent } from './types';

const defaultEvents: ClickEvent[] = ['mousedown', 'touchstart'];

export function useClickAway(
    ref: RefObject<HTMLElement | null>,
    onClickAway: (event: DocumentEventMap[ClickEvent]) => void,
) {
    useEventsAway(ref, onClickAway, defaultEvents);
}
