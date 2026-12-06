import type { SxProps, Theme } from '@mui/material';

export const PAPER_SX: SxProps = {
    padding: 1,
    borderRadius: 3,
    display: 'flex',
    gap: 1,
};

export const SEARCH_SX: SxProps = { flexGrow: 1 };
export const SEARCH_INPUT_PROPS = { 'aria-label': 'поиск' };

export const getIconSx: SxProps<Theme> = theme => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(1),
    borderRadius: '50%',
    color: theme.palette.action.active,
});
