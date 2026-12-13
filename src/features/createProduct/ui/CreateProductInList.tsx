import { ListItemIcon, ListItemText } from '@mui/material';
import Add from '@mui/icons-material/Add';
import { PRODUCT_CSS } from '@entities/product';

interface ICreateProductInList
    extends Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
    label?: string;
}

export const CreateProductInList: React.FunctionComponent<
    ICreateProductInList
> = ({ label, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`${PRODUCT_CSS} border-none w-full shadow-item bg-control-light`}
        >
            <ListItemIcon
                sx={{
                    minWidth: 50,
                    minHeight: 50,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'black',
                }}
            >
                <Add />
            </ListItemIcon>
            <ListItemText
                primary={label}
                slotProps={{
                    primary: {
                        sx: {
                            fontSize: '1rem',
                            userSelect: 'none',
                            textAlign: 'start',
                        },
                    },
                }}
            />
        </button>
    );
};
