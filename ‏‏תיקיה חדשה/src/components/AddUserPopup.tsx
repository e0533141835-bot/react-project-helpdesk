import React, { useState } from 'react';
import { 
    Dialog, DialogTitle, DialogContent, DialogActions, 
    Button, TextField, FormControl, InputLabel, Select, MenuItem, Stack 
} from '@mui/material';
import { createUser } from '../services/admin_agentService';
import Swal from 'sweetalert2';

interface AddUserPopupProps {
    onUserAdded: () => void; 
}

const AddUserPopup: React.FC<AddUserPopupProps> = ({ onUserAdded }) => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'customer' 
    });

    const handleSave = async () => {
        if (!formData.name || !formData.email || !formData.password) {
            Swal.fire('שגיאה', 'נא למלא את כל השדות', 'error');
            return;
        }

        try {
            await createUser({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role as 'customer' | 'agent' | 'admin'
            });
            Swal.fire('הצלחה!', 'המשתמש נוסף למערכת', 'success');
            setOpen(false);
            setFormData({ name: '', email: '', password: '', role: 'customer' });
            onUserAdded();
        } catch (error) {
            Swal.fire('שגיאה', 'לא ניתן היה להוסיף את המשתמש', 'error');
        }
    };

    return (
        <React.Fragment>
            <Button 
                variant="contained" 
                onClick={() => setOpen(true)}
                sx={{ bgcolor: '#0F172A', '&:hover': { bgcolor: '#1e293b' } }}
            >
                הוספת לקוח/סוכן
            </Button>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
                <DialogTitle sx={{ fontWeight: 700 }}>הוספת משתמש חדש</DialogTitle>
                <DialogContent>
                    <Stack spacing={3} sx={{ mt: 1 }}>
                        <TextField 
                            label="שם מלא" 
                            fullWidth 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                        <TextField 
                            label="אימייל" 
                            type="email"
                            fullWidth 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                        <TextField 
                            label="סיסמה" 
                            type="password"
                            fullWidth 
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        <FormControl fullWidth>
                            <InputLabel>תפקיד</InputLabel>
                            <Select 
                                value={formData.role} 
                                label="תפקיד"
                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                            >
                                <MenuItem value="customer">לקוח (Customer)</MenuItem>
                                <MenuItem value="agent">סוכן (Agent)</MenuItem>
                                <MenuItem value="admin">מנהל (Admin)</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setOpen(false)} color="inherit">ביטול</Button>
                    <Button onClick={handleSave} variant="contained" color="primary">צור משתמש</Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
};

export default AddUserPopup;