import type { DrawerProps, SxProps, Theme } from '@mui/material';

const DRAWER_SX: SxProps<Theme> = {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
};

export const DRAWER_SLOT_PROPS: DrawerProps['slotProps'] = {
    paper: {
        sx: DRAWER_SX,
    },
};
