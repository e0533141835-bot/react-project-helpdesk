import  { useEffect, useState, useRef } from "react";
import { addComment, getAllComments } from "../services/clientService";
import { Drawer, Box, Typography, IconButton, TextField, Stack, Paper, Button } from "@mui/material";
import { Close as CloseIcon, Send as SendIcon, Chat as ChatIcon } from "@mui/icons-material";
import { useAuth } from "../context/authContext";
import { useParams, useNavigate } from "react-router-dom"; // הוספת ייבואים
import type { ResponseComment } from "./interfaces";

const PopupComments = ({ ticketId }: { ticketId: number }) => {
    const { id } = useParams(); // מושך את ה-ID מה-URL
    const navigate = useNavigate();
    const { user } = useAuth();
    const [comments, setComments] = useState<ResponseComment[]>([]);
    const [newComment, setNewComment] = useState("");
    const [open, setOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    // אפקט שבודק אם ה-URL תואם לכרטיס הזה
    useEffect(() => {
        if (id && Number(id) === ticketId) {
            setOpen(true);
        } else {
            setOpen(false);
        }
    }, [id, ticketId]);

    const fetchComments = async () => {
        try {
            const data = await getAllComments(ticketId);
            setComments(data);
        } catch (e) { console.error(e); }
    };

    useEffect(() => { if (open) fetchComments(); }, [open]);
    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [comments]);

    const addNewComment = async () => {
        if (!newComment.trim()) return;
        await addComment(ticketId, newComment);
        setNewComment("");
        fetchComments();
    };

    const handleClose = () => {
        setOpen(false);
        navigate('/dashboard'); // כשסוגרים את הצ'אט, חוזרים לכתובת הראשית
    };

    return (
        <>
            {/* לחיצה על הכפתור תעדכן את ה-URL במקום רק לפתוח state */}
            <Button 
                startIcon={<ChatIcon />} 
                size="small" 
                onClick={(e) => {
                    e.stopPropagation(); // מונע לחיצה כפולה אם הכפתור בתוך ה-Paper
                    navigate(`/tickets/${ticketId}`);
                }}
            >
                צ'אט תמיכה
            </Button>

            <Drawer 
                anchor="right" 
                open={open} 
                onClose={handleClose} 
                PaperProps={{ sx: { width: { xs: '100%', sm: 400 }, bgcolor: '#F8FAFC' } }}
            >
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#0F172A', color: 'white' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>שיחת תמיכה #{ticketId}</Typography>
                    <IconButton onClick={handleClose} sx={{ color: 'white' }}><CloseIcon /></IconButton>
                </Box>
                
                <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {comments.map((c) => {
                        const isMe = c.author_id === user?.id;
                        return (
                            <Box key={c.id} sx={{ alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                                <Paper elevation={0} sx={{ 
                                    p: 1.5, borderRadius: isMe ? '20px 20px 0 20px' : '20px 20px 20px 0',
                                    bgcolor: isMe ? '#2563EB' : 'white', color: isMe ? 'white' : 'inherit',
                                    border: isMe ? 'none' : '1px solid #E2E8F0'
                                }}>
                                    {!isMe && <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', mb: 0.5, color: '#64748B' }}>{c.author_name}</Typography>}
                                    <Typography variant="body2">{c.content}</Typography>
                                </Paper>
                                <Typography variant="caption" sx={{ fontSize: '0.65rem', mt: 0.5, display: 'block', textAlign: isMe ? 'right' : 'left', color: '#94A3B8' }}>
                                    {new Date(c.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                                </Typography>
                            </Box>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </Box>

                <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid #E2E8F0' }}>
                    <Stack direction="row" spacing={1}>
                        <TextField 
                            fullWidth size="small" placeholder="הקלידו הודעה..." 
                            value={newComment} onChange={(e) => setNewComment(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addNewComment()}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 4, bgcolor: '#F1F5F9' } }}
                        />
                        <IconButton onClick={addNewComment} disabled={!newComment.trim()} sx={{ bgcolor: '#2563EB', color: 'white', '&:hover': { bgcolor: '#1D4ED8' } }}>
                            <SendIcon />
                        </IconButton>
                    </Stack>
                </Box>
            </Drawer>
        </>
    );
};
export default PopupComments;