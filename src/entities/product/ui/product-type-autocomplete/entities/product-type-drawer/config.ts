import type { DrawerProps, SxProps, Theme } from '@mui/material';

export const DRAWER_SX: SxProps<Theme> = {
    '& .MuiDrawer-paper': {
        overflow: 'visible',
    },
};

export const DRAWER_SLOT_PROPS: DrawerProps['slotProps'] = {
    transition: {
        appear: true,
    },
};
