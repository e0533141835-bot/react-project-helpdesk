import { useEffect, useState, type FunctionComponent } from "react";
import {
    Button, Dialog, DialogActions, DialogContent,
    DialogTitle, FormControl, InputLabel, Select, MenuItem, Stack, Box, IconButton, Divider
} from "@mui/material";
import { Delete as DeleteIcon, Save as SaveIcon, Close as CloseIcon } from "@mui/icons-material";
import { editTicket, getStatus, getPriorities, getAllUsers, deleteTicket } from "../services/admin_agentService";
import type { User } from "./interfaces";
import Swal from "sweetalert2";

import type { EditTickets } from "../components/interfaces";

interface Status {
    id: number;
    name: string;
}

interface Priority {
    id: number;
    name: string;
}
interface PopupEditProps {
    ticketId: number;
    initialStatus: number;
    initialPriority: number;
    initialAgentId?: number | null;
    userRole: 'admin' | 'agent';
    onUpdate: () => void;
}

const PopupEdit: FunctionComponent<PopupEditProps> = ({
    ticketId, initialStatus, initialPriority, initialAgentId, userRole, onUpdate
}) => {
    const [open, setOpen] = useState(false);
    // const [statuses, setStatuses] = useState<any[]>([]);
    // const [priorities, setPriorities] = useState<any[]>([]);
    const [agents, setAgents] = useState<User[]>([]);
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [priorities, setPriorities] = useState<Priority[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<number | string>(initialStatus);
    const [selectedPriority, setSelectedPriority] = useState<number | string>(initialPriority);
    const [selectedAgent, setSelectedAgent] = useState<number | string>(initialAgentId || "");

    useEffect(() => {
        if (open) {
            setSelectedStatus(initialStatus);
            setSelectedPriority(initialPriority);
            setSelectedAgent(initialAgentId || "");
            loadData();
        }
    }, [open, initialStatus, initialPriority, initialAgentId]);

    const loadData = async () => {
        try {
            const [s, p] = await Promise.all([getStatus(), getPriorities()]);
            setStatuses(s);
            setPriorities(p);

            if (userRole === 'admin') {
                const u = await getAllUsers();
                setAgents(u.filter((user: User) => user.role === 'agent' || user.role === 'admin'));
            }
        } catch (error) {
            console.error("טעינת נתונים נכשלה", error);
        }
    };

    // const handleSave = async () => {
    //     try {
    //         const updateData: any = {
    //             status_id: Number(selectedStatus),
    //         };

    //         if (userRole === 'admin') {
    //             updateData.priority_id = Number(selectedPriority);
    //             if (selectedAgent && selectedAgent !== "") {
    //                 updateData.assigned_to = Number(selectedAgent);
    //             }
    //         }

    //         await editTicket(ticketId, updateData);

    //         // הפופאפ המעודכן - במרכז המסך
    //         Swal.fire({
    //             icon: 'success',
    //             title: 'העדכון בוצע בהצלחה',
    //             text: `פנייה #${ticketId} עודכנה במערכת`,
    //             position: 'center', // מרכז המסך
    //             showConfirmButton: false,
    //             timer: 2000,
    //             timerProgressBar: true,
    //             padding: '2rem',
    //             color: '#0F172A',
    //             iconColor: '#2563EB',
    //             background: '#ffffff',
    //             backdrop: `rgba(15, 23, 42, 0.4)` // מחשיך מעט את הרקע מסביב
    //         });

    //         onUpdate();
    //         setOpen(false);
    //     } catch (error: any) {
    //         console.error("Update failed:", error);
    //         const errorMsg = error.response?.data?.message || 'לא ניתן לעדכן את הפנייה.';
    //         Swal.fire({
    //             title: 'שגיאת עדכון',
    //             text: errorMsg,
    //             icon: 'error',
    //             confirmButtonColor: '#0F172A'
    //         });
    //     }
    // };

    const handleSave = async () => {
        try {
            const updateData: EditTickets = {
                status_id: Number(selectedStatus)
            };

            if (userRole === "admin") {
                updateData.priority_id = Number(selectedPriority);
                if (selectedAgent && selectedAgent !== "") {
                    updateData.assigned_to = Number(selectedAgent);
                }
            }

            await editTicket(ticketId, updateData);

            Swal.fire({
                icon: "success",
                title: "העדכון בוצע בהצלחה",
                text: `פנייה #${ticketId} עודכנה במערכת`,
                position: "center",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
                padding: "2rem",
                color: "#0F172A",
                iconColor: "#2563EB",
                background: "#ffffff",
                backdrop: `rgba(15, 23, 42, 0.4)`
            });

            onUpdate();
            setOpen(false);
        } catch (error: unknown) {
            console.error("Update failed:", error);
            const message =
                (error as { response?: { data?: { message?: string } } }).response?.data?.message ??
                "לא ניתן לעדכן את הפנייה.";
            Swal.fire({
                title: "שגיאת עדכון",
                text: message,
                icon: "error",
                confirmButtonColor: "#0F172A"
            });
        }
    };
    const handleDeleteClick = async () => {
        const result = await Swal.fire({
            title: 'למחוק את הפנייה?',
            text: "פעולה זו היא סופית ולא ניתן לבטלה!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            cancelButtonColor: '#64748B',
            confirmButtonText: 'כן, מחק לצמיתות',
            cancelButtonText: 'ביטול',
            reverseButtons: true
        });

        if (result.isConfirmed) {
            try {
                await deleteTicket(ticketId);
                Swal.fire({
                    title: 'נמחק!',
                    text: 'הפנייה הוסרה בהצלחה.',
                    icon: 'success',
                    confirmButtonColor: '#0F172A'
                });
                onUpdate();
                setOpen(false);
            } catch (error: any) {
                console.error("Delete failed:", error);
                Swal.fire({
                    title: 'לא ניתן למחוק את הפנייה',
                    html: `
                        <div style="text-align: right; direction: rtl;">
                            <p>קיימות תגובות רשומות לפנייה זו.</p>
                            <p style="font-size: 0.9rem; color: #64748B;">
                                לשמירה על שלמות הנתונים, המערכת אינה מאפשרת מחיקה של פניות עם היסטוריית שיחה.
                            </p>
                        </div>
                    `,
                    icon: 'error',
                    confirmButtonText: 'הבנתי',
                    confirmButtonColor: '#0F172A'
                });
            }
        }
    };

    return (
        <Box>
            <Button variant="contained" size="small" onClick={() => setOpen(true)} sx={{ bgcolor: '#1E293B', color: 'white', fontWeight: 600 }}>
                ערוך
            </Button>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
                <DialogTitle sx={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    עדכון פנייה #{ticketId}
                    <IconButton onClick={() => setOpen(false)} size="small">
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <Divider />
                <DialogContent>
                    <Stack spacing={3} sx={{ mt: 1 }}>
                        <FormControl fullWidth size="small">
                            <InputLabel>סטטוס פנייה</InputLabel>
                            <Select
                                value={selectedStatus}
                                label="סטטוס פנייה"
                                onChange={(e) => setSelectedStatus(e.target.value as number)}
                            >
                                {statuses.map(s => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
                            </Select>
                        </FormControl>

                        {userRole === 'admin' && (
                            <>
                                <FormControl fullWidth size="small">
                                    <InputLabel>עדיפות</InputLabel>
                                    <Select
                                        value={selectedPriority}
                                        label="עדיפות"
                                        onChange={(e) => setSelectedPriority(e.target.value as number)}
                                    >
                                        {priorities.map(p => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
                                    </Select>
                                </FormControl>

                                <FormControl fullWidth size="small">
                                    <InputLabel>סוכן מטפל</InputLabel>
                                    <Select
                                        value={selectedAgent}
                                        label="סוכן מטפל"
                                        onChange={(e) => setSelectedAgent(e.target.value)}
                                    >
                                        <MenuItem value=""><em>ללא סוכן (השאר ללא שיבוץ)</em></MenuItem>
                                        {agents.map(a => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
                                    </Select>
                                </FormControl>
                            </>
                        )}
                    </Stack>
                </DialogContent>
                <Divider />
                <DialogActions sx={{ p: 2, justifyContent: 'space-between', bgcolor: '#F8FAFC' }}>
                    {userRole === 'admin' ? (
                        <IconButton color="error" onClick={handleDeleteClick} title="מחיקת פנייה">
                            <DeleteIcon />
                        </IconButton>
                    ) : <Box />}
                    <Stack direction="row" spacing={1}>
                        <Button onClick={() => setOpen(false)} variant="text" sx={{ color: '#64748B' }}>ביטול</Button>
                        <Button
                            onClick={handleSave}
                            variant="contained"
                            startIcon={<SaveIcon />}
                            sx={{ borderRadius: 2, px: 3, bgcolor: '#0F172A', '&:hover': { bgcolor: '#1E293B' } }}
                        >
                            שמור שינויים
                        </Button>
                    </Stack>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default PopupEdit;