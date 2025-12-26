import { useContext, useState, useEffect } from 'react';
import { TicketContext } from "../context/ticketContext";
import { useAuth } from "../context/authContext";
import TicketFilters from "./TicketFilters";
import {
    Container, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Typography, Stack, Box
} from '@mui/material';
import type { ResponseTicket } from './interfaces';
import PopupEdit from './popupEdit';
import PopupComments from './popupComments';

const AgentDashboard = () => {
    const { tickets, getTickets } = useContext(TicketContext)!;
    const { loading } = useAuth();

    const [displayTickets, setDisplayTickets] = useState<ResponseTicket[]>([]);

    useEffect(() => {
        setDisplayTickets(tickets);
    }, [tickets]);

    if (loading) return <Box sx={{ p: 5, textAlign: 'center' }}>טוען נתונים...</Box>;

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#1e293b' }}>
                פניות לטיפולי
            </Typography>

            <TicketFilters
                tickets={tickets}
                onFilteredTickets={setDisplayTickets}
                showUserFilters={false} // סוכן לא צריך לסנן לפי "סוכנים אחרים"
            />

            <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2, mt: 3 }}>
                <Table>
                    <TableHead sx={{ bgcolor: "#f1f5f9" }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>מס פניה</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>נושא</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>סטטוס</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>עדיפות</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>פעולות</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {displayTickets.map((ticket) => (
                            <TableRow key={ticket.id} hover>
                                <TableCell>#{ticket.id}</TableCell>
                                <TableCell sx={{ fontWeight: 500 }}>{ticket.subject}</TableCell>
                                <TableCell>
                                    <Box sx={{
                                        px: 1.5, py: 0.5, borderRadius: 1, display: 'inline-block',
                                        bgcolor: ticket.status_id === 3 ? '#dcfce7' : '#f1f5f9', // דוגמה לצבע סטטוס סגור
                                        fontSize: '0.85rem'
                                    }}>
                                        {ticket.status_name}
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    {ticket.priority_id}
                                </TableCell>
                                <TableCell align="center">
                                    <Stack direction="row" spacing={1} justifyContent="center">
                                        <PopupEdit
                                            ticketId={ticket.id}
                                            initialStatus={ticket.status_id}
                                            initialPriority={ticket.priority_id}
                                            initialAgentId={ticket.assigned_to}
                                            userRole="agent" 
                                            onUpdate={getTickets}
                                        />
                                        <PopupComments ticketId={ticket.id} />
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}

                        {displayTickets.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                                    <Typography color="text.secondary">לא נמצאו פניות תואמות</Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default AgentDashboard;