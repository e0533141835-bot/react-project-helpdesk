import * as React from 'react';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import AddTicket from './addTicketForm';
import { Add } from "@mui/icons-material";
import type { ResponseTicket, TicketFormData } from './interfaces';
import { addTicket } from '../services/clientService';
import { useLocation, useNavigate } from 'react-router-dom';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}));

interface PopupTicketProps {
    onAddTicket: (ticket: ResponseTicket) => void;
}

const PopupTicket: React.FunctionComponent<PopupTicketProps> = ({ onAddTicket }) => {
    const [open, setOpen] = React.useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // בדיקה: אם ה-URL משתנה ל-new, פתח את הפופאפ. אם לא, סגור אותו.
    React.useEffect(() => {
        if (location.pathname === '/tickets/new') {
            setOpen(true);
        } else {
            setOpen(false);
        }
    }, [location]);

    const onSubmit = async (data: TicketFormData) => {
        try {
            const response = await addTicket(data);
            onAddTicket(response);
            handleClose(); // סגירה וניווט חזרה
        } catch (error) {
            console.error("Failed to add ticket:", error);
        }
    }

    const handleClickOpen = () => {
        navigate('/tickets/new'); // במקום רק סטייט, אנחנו משנים כתובת
    };

    const handleClose = () => {
        navigate('/tickets'); // חזרה לכתובת הרגילה סוגרת את הפופאפ
    };

    return (
        <React.Fragment>
            <Button 
                variant="contained" 
                startIcon={<Add />} 
                onClick={handleClickOpen}
                sx={{ borderRadius: 3, px: 4, py: 1.5, fontWeight: 700, bgcolor: '#2563EB' }}
            >
                פנייה חדשה
            </Button>
            
            <BootstrapDialog
                aria-labelledby="customized-dialog-title"
                open={open}
                onClose={handleClose}
            >
                <DialogContent dividers sx={{ minWidth: {xs: '300px', sm: '500px'} }}>
                    <AddTicket onSubmit={onSubmit} />
                </DialogContent>
                
                <DialogActions>
                    <Button onClick={handleClose} color="inherit">
                        ביטול
                    </Button>
                </DialogActions>
            </BootstrapDialog>
        </React.Fragment>
    );
}

export default PopupTicket;