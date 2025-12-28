import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import Swal from 'sweetalert2';

interface AddConfigProps {
    type: 'status' | 'priority';
    onAdd: (name: string) => Promise<void>;
}

const AddConfigPopup: React.FC<AddConfigProps> = ({ type, onAdd }) => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');

    const handleSave = async () => {
        if (!name.trim()) return;
        try {
            await onAdd(name);
            Swal.fire('הצלחה!', `${type === 'status' ? 'הסטטוס' : 'העדיפות'} נוספה`, 'success');
            setName('');
            setOpen(false);
        } catch (error) {
            Swal.fire('שגיאה', 'הפעולה נכשלה', 'error');
        }
    };

    return (
        <>
            <Button variant="outlined" onClick={() => setOpen(true)} sx={{ ml: 1 }}>
                הוסף {type === 'status' ? 'סטטוס' : 'עדיפות'}
            </Button>
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>הוספת {type === 'status' ? 'סטטוס חדש' : 'עדיפות חדשה'}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="שם"
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>ביטול</Button>
                    <Button onClick={handleSave} variant="contained">שמור</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default AddConfigPopup;