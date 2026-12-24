import { useModalHistory } from '@shared/lib';
import type { FilterDrawerProps } from '../types';

export const TrackExit = ({ onClose }: Pick<FilterDrawerProps, 'onClose'>) => {
    useModalHistory(onClose);
    return null;
};
