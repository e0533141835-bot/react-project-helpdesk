
import { useEffect, useContext, useState } from 'react';
import {
    Container, Typography, Paper, Stack,
    IconButton, Tabs, Tab, Box, Avatar, Chip, Button, Divider,
    Card, CardContent,
    Grid
} from "@mui/material";
import {
    DeleteOutline, Group, ReceiptLong, Settings,
    ChatBubbleOutline
} from "@mui/icons-material";
import { TicketContext } from "../context/ticketContext";
import { deleteTicket, getAllUsers, createStatus, createPriority } from '../services/admin_agentService';
import PopupEdit from "./popupEdit";
import PopupComments from "./popupComments";
import AddUserPopup from './AddUserPopup';
import AddConfigPopup from './AddConfigPopup';
import type { ResponseTicket, User } from './interfaces';
import Swal from 'sweetalert2';

const AdminDashboard = () => {
    const { tickets, getTickets } = useContext(TicketContext)!;
    const [tab, setTab] = useState(0);
    const [users, setUsers] = useState<User[]>([]);
    const [userFilter, setUserFilter] = useState('all');

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const data = await getAllUsers();
            setUsers(data);
        } catch (e) { console.error("Error loading users", e); }
    };

    const handleDelete = async (id: number) => {
        const result = await Swal.fire({
            title: 'למחוק את הפנייה?',
            text: "פעולה זו תסיר את הפנייה לצמיתות מהמערכת",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#EF4444',
            cancelButtonText: 'ביטול',
            confirmButtonText: 'כן, מחק פנייה',
            reverseButtons: true
        });

        if (result.isConfirmed) {
            try {
                await deleteTicket(id);
                getTickets();
                Swal.fire({ title: 'נמחק!', icon: 'success', timer: 1500, showConfirmButton: false });
            } catch (error: any) {
                Swal.fire({
                    title: 'לא ניתן למחוק את הפנייה',
                    html: `
                    <div style="text-align: right; direction: rtl;">
                        <p>קיימות תגובות רשומות לפנייה זו.</p>
                        <p style="font-size: 0.9rem; color: #64748B;">
                            לשמירה על שלמות הנתונים, לא ניתן למחוק פניות עם היסטוריית שיחה.
                        </p>
                    </div>`,
                    icon: 'error',
                    confirmButtonText: 'הבנתי',
                    confirmButtonColor: '#0F172A'
                });
            }
        }
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header Section */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A' }}>ניהול מערכת</Typography>
                    <Typography color="text.secondary">Elite Support Admin Panel</Typography>
                </Box>
                <AddUserPopup onUserAdded={loadUsers} />
            </Stack>

            {/* Navigation Tabs */}
            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 4, borderBottom: 1, borderColor: 'divider' }}>
                <Tab icon={<ReceiptLong />} label="פניות שירות" iconPosition="start" sx={{ fontWeight: 700 }} />
                <Tab icon={<Group />} label="משתמשים וצוות" iconPosition="start" sx={{ fontWeight: 700 }} />
                <Tab icon={<Settings />} label="הגדרות מערכת" iconPosition="start" sx={{ fontWeight: 700 }} />
            </Tabs>
        
            {/* Tab 0: Tickets Grid */}
            {tab === 0 && (
                <Grid container spacing={3}>
                    {tickets.map((ticket) => (
                        <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }} key={ticket.id}>
                            <Card sx={{
                                borderRadius: 4,
                                borderLeft: `6px solid ${
                                    ticket.priority_id === 3 ? '#EF4444' : 
                                    ticket.priority_id === 2 ? '#F59E0B' : '#10B981'
                                }`,
                                transition: 'transform 0.2s',
                                '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 },
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                            #{ticket.id}
                                        </Typography>
                                        <Chip
                                            label={ticket.priority_name}
                                            size="small"
                                            sx={{
                                                bgcolor: ticket.priority_id === 3 ? '#FEE2E2' : ticket.priority_id === 2 ? '#FEF3C7' : '#D1FAE5',
                                                color: ticket.priority_id === 3 ? '#991B1B' : ticket.priority_id === 2 ? '#92400E' : '#065F46',
                                                fontWeight: 800,
                                                fontSize: '0.7rem'
                                            }}
                                        />
                                    </Stack>

                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, fontSize: '1.1rem', color: '#1E293B' }}>
                                        {ticket.subject}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary" sx={{
                                        mb: 2,
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden',
                                        height: '40px'
                                    }}>
                                        {ticket.description}
                                    </Typography>

                                    <Stack direction="row" spacing={3} sx={{ mt: 2 }}>
                                        <Box>
                                            <Typography variant="caption" display="block" color="text.secondary">סטטוס</Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 700 }}>{ticket.status_name}</Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" display="block" color="text.secondary">סוכן מטפל</Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                                {ticket.assigned_to_name || 'טרם שובץ'}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </CardContent>

                                <Divider />

                                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#F8FAFC' }}>
                                    <Stack direction="row" spacing={1}>
                                        <PopupComments ticketId={ticket.id} />
                                        <PopupEdit
                                            ticketId={ticket.id}
                                            initialStatus={ticket.status_id}
                                            initialPriority={ticket.priority_id}
                                            initialAgentId={ticket.assigned_to}
                                            userRole="admin"
                                            onUpdate={getTickets}
                                        />
                                    </Stack>
                                    
                                    <IconButton 
                                        onClick={() => handleDelete(ticket.id)}
                                        sx={{ 
                                            color: '#EF4444', 
                                            bgcolor: '#FEE2E2', 
                                            '&:hover': { bgcolor: '#FCA5A5', color: 'white' } 
                                        }}
                                        size="small"
                                    >
                                        <DeleteOutline fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Tab 1: Users Grid */}
            {tab === 1 && (
                <Box>
                    <Stack direction="row" spacing={2} sx={{ mb: 4, justifyContent: 'center' }}>
                        {['all', 'admin', 'agent', 'customer'].map((role) => (
                            <Button
                                key={role}
                                variant={userFilter === role ? "contained" : "outlined"}
                                onClick={() => setUserFilter(role)}
                                sx={{ borderRadius: 6, px: 3, fontWeight: 700 }}
                            >
                                {role === 'all' ? 'הכל' : role === 'admin' ? 'מנהלים' : role === 'agent' ? 'סוכנים' : 'לקוחות'}
                            </Button>
                        ))}
                    </Stack>

                    <Grid container spacing={3}>
                        {users
                            .filter(u => userFilter === 'all' || u.role === userFilter)
                            .map((user) => (
                                <Grid size={{ xs: 12, md: 6 ,lg:4}} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }} key={user.id}>
                                    <Card sx={{ borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
                                        <CardContent>
                                            <Stack direction="row" alignItems="center" spacing={2}>
                                                <Avatar sx={{ 
                                                    width: 56, height: 56,
                                                    bgcolor: user.role === 'admin' ? '#EF4444' : user.role === 'agent' ? '#3B82F6' : '#10B981',
                                                    fontSize: '1.5rem', fontWeight: 700
                                                }}>
                                                    {user.name[0]}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{user.name}</Typography>
                                                    <Typography variant="body2" color="text.secondary">{user.email}</Typography>
                                                    <Chip
                                                        label={user.role}
                                                        size="small"
                                                        sx={{ mt: 1, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem' }}
                                                    />
                                                </Box>
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                    </Grid>
                </Box>
            )}

            {/* Tab 2: Settings */}
            {tab === 2 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <Paper sx={{ p: 4, borderRadius: 4, height: '100%' }}>
                            <Typography variant="h6" sx={{ mb: 1, fontWeight: 800 }}>סטטוסים במערכת</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>הוסף סטטוסים לניהול תהליך העבודה</Typography>
                            <AddConfigPopup type="status" onAdd={async (name) => { await createStatus({ name }); }} />
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <Paper sx={{ p: 4, borderRadius: 4, height: '100%' }}>
                            <Typography variant="h6" sx={{ mb: 1, fontWeight: 800 }}>רמות עדיפות</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>הגדר רמות דחיפות לטיפול בפניות</Typography>
                            <AddConfigPopup type="priority" onAdd={async (name) => { await createPriority({ name }); }} />
                        </Paper>
                    </Grid>
                </Grid>
            )}
        </Container>
    );
};

export default AdminDashboard;

