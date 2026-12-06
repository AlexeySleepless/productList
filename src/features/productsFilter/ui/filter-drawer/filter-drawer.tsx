import { Drawer, Typography } from '@mui/material';
import { DRAWER_SLOT_PROPS } from './config';
import type { FilterDrawerProps } from './types';
import classes from './filter-drawer.module.css';
import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { TrackExit } from './entities/track-exit';

export const FilterDrawer = ({
    open,
    onClose,
    children,
    title,
}: FilterDrawerProps) => {
    return (
        <Drawer
            open={open}
            anchor="bottom"
            onClose={onClose}
            slotProps={DRAWER_SLOT_PROPS}
        >
            <div className={classes.filtersContainer}>
                <TrackExit onClose={onClose} />
                <div className={classes.filtersHeader}>
                    <div className={classes.filterTitle}>
                        <Typography variant="h6">{title}</Typography>
                    </div>

                    <div className={classes.filterClose}>
                        <IconButton aria-label="закрыть окно" onClick={onClose}>
                            <CloseIcon />
                        </IconButton>
                    </div>
                </div>
                {children}
            </div>
        </Drawer>
    );
};
