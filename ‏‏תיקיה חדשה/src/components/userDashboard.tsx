import { Container, Typography, Box, Chip, Divider, Stack, Paper, Button } from "@mui/material";
import { Timer, CheckCircle, HourglassEmpty } from "@mui/icons-material";
import PopupTicket from "./popupTicket";
import PopupComments from "./popupComments";
import { useContext, useState } from "react";
import { TicketContext } from "../context/ticketContext";
import { useNavigate } from "react-router-dom"; 
import type { ReactElement } from "react";

type StatusKey = "Open" | "In Progress" | "Closed";

interface StatusStyle {
  color: string;
  bg: string;
  borderColor: string;
  icon?: ReactElement;
}

const statusStyles: Record<StatusKey, StatusStyle> = {
  Open: {
    color: "#EF4444",
    bg: "rgba(239, 68, 68, 0.1)",
    borderColor: "#EF4444",
    icon: <HourglassEmpty fontSize="small" />
  },
  "In Progress": {
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.1)",
    borderColor: "#F59E0B",
    icon: <Timer fontSize="small" />
  },
  Closed: {
    color: "#10B981",
    bg: "rgba(16, 185, 129, 0.1)",
    borderColor: "#10B981",
    icon: <CheckCircle fontSize="small" />
  }
};

const getStatusStyles = (status: string): StatusStyle => {
  return statusStyles[status as StatusKey] ?? {
    color: "#64748B",
    bg: "rgba(100, 116, 139, 0.1)",
    borderColor: "#E2E8F0",
    icon: null
  };
};

const getPriorityBorderColor = (priorityId: number): string => {
  if (priorityId === 3) return "#EF4444"; // גבוהה
  if (priorityId === 2) return "#F59E0B"; // בינונית
  return "#10B981"; // נמוכה
};

const UserDasboard = () => {
    const { tickets, getTickets, loading } = useContext(TicketContext)!;
    const navigate = useNavigate(); 
    const [priorityFilter, setPriorityFilter] = useState<"all" | 1 | 2 | 3>("all");

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 6, textAlign: 'center' }}>
                <Typography>טוען פניות...</Typography>
            </Container>
        );
    }

    const sortedTickets = [...(tickets || [])].sort((a, b) => b.priority_id - a.priority_id);

    const filteredTickets = sortedTickets.filter((ticket) => {
        if (priorityFilter === "all") return true;
        return ticket.priority_id === priorityFilter;
    });

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={6}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#0F172A', mb: 1 }}>הפניות שלי</Typography>
                    <Typography variant="body1" color="text.secondary">עקוב אחר סטטוס הפניות שלך ונהל שיח עם הצוות</Typography>
                </Box>
                <PopupTicket onAddTicket={getTickets} />
            </Stack>

            {/* כפתורי סינון */}
            <Stack direction="row" spacing={1} mb={3}>
                <Button
                    variant={priorityFilter === "all" ? "contained" : "outlined"}
                    onClick={() => setPriorityFilter("all")}
                >
                    כל העדיפויות
                </Button>
                <Button
                    variant={priorityFilter === 3 ? "contained" : "outlined"}
                    color="error"
                    onClick={() => setPriorityFilter(3)}
                >
                    גבוהה
                </Button>
                <Button
                    variant={priorityFilter === 2 ? "contained" : "outlined"}
                    color="warning"
                    onClick={() => setPriorityFilter(2)}
                >
                    בינונית
                </Button>
                <Button
                    variant={priorityFilter === 1 ? "contained" : "outlined"}
                    color="success"
                    onClick={() => setPriorityFilter(1)}
                >
                    נמוכה
                </Button>
            </Stack>

            {/* רשימת פניות */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', lg: '1fr 1fr 1fr' }, gap: 3 }}>
                {filteredTickets.map((ticket) => {
                    const status = getStatusStyles(ticket.status_name);
                    
                    return (
                        <Paper 
                            key={ticket.id}
                            elevation={0}
                            onClick={() => navigate(`/tickets/${ticket.id}`)} 
                            sx={{ 
                                p: 3, 
                                borderRadius: 4, 
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                border: '2px solid',
                                borderColor: getPriorityBorderColor(ticket.priority_id),
                                '&:hover': { 
                                    transform: 'translateY(-5px)',
                                    boxShadow: '0 12px 20px -5px rgba(0,0,0,0.1)'
                                }
                            }}
                        >
                            <Stack direction="row" justifyContent="space-between" mb={2}>
                                <Chip 
                                    icon={status.icon || undefined} 
                                    label={ticket.status_name} 
                                    sx={{ bgcolor: status.bg, color: status.color, fontWeight: 700 }} 
                                />
                                <Typography variant="caption" color="text.disabled">
                                    {new Date(ticket.created_at).toLocaleDateString('he-IL')}
                                </Typography>
                            </Stack>

                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#1E293B' }}>
                                {ticket.subject}
                            </Typography>
                            
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, height: '3em', overflow: 'hidden' }}>
                                {ticket.description}
                            </Typography>

                            <Box sx={{ bgcolor: '#F8FAFC', p: 1.5, borderRadius: 2, mb: 2 }}>
                                <Typography variant="caption" sx={{ display: 'block', color: '#64748B', fontWeight: 600 }}>
                                    סוכן מטפל: <span style={{ color: '#0F172A' }}>{ticket.assigned_to_name || 'טרם שובץ סוכן'}</span>
                                </Typography>
                            </Box>

                            <Divider sx={{ mb: 2 }} />

                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="caption" sx={{ fontWeight: 700, color: '#475569' }}>
                                    עדיפות: {ticket.priority_name}
                                </Typography>
                                <PopupComments ticketId={ticket.id} />
                            </Stack>
                        </Paper>
                    );
                })}
            </Box>

            {filteredTickets.length === 0 && (
                <Typography color="text.secondary" sx={{ mt: 4, textAlign: 'center' }}>
                    אין פניות התואמות לחיפוש שלך או שטרם נוצרו פניות.
                </Typography>
            )}
        </Container>
    );
}

export default UserDasboard;