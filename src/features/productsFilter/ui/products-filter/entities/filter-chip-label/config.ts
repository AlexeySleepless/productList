import type { SxProps, Theme } from '@mui/material';
import classes from './filter-chip-label.module.css';

export const LABEL_CSS = classes.container;

export const getAvatarSx: SxProps<Theme> = theme => ({
    bgcolor: 'white',
    minWidth: 20,
    height: 20,
    borderRadius: 20,
    paddingInline: '6px',
    fontSize: '13px',
    color: theme.palette.primary.main,
});
