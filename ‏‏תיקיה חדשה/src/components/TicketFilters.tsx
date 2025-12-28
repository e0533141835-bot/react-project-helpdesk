import { useEffect, useState } from "react";
import { Stack, TextField, MenuItem, FormControl, InputLabel, Select, InputAdornment, Paper } from "@mui/material";
import { Search, FilterList } from "@mui/icons-material";
import { getStatus, getAllUsers } from "../services/admin_agentService";
import { useAuth } from "../context/authContext";
import type { User, ResponseTicket } from "./interfaces";
interface StatusOption {
  id: number;
  name: string;
}
interface TicketFiltersProps {
    tickets: ResponseTicket[]; 
    onFilteredTickets: (filtered: ResponseTicket[]) => void;
    showUserFilters: boolean;
}

const TicketFilters = ({ tickets, onFilteredTickets, showUserFilters }: TicketFiltersProps) => {
    const { user } = useAuth();
    const [statuses, setStatuses] = useState<StatusOption[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [search, setSearch] = useState("");
    const [statusId, setStatusId] = useState<string | number>("all");
    const [assignedTo, setAssignedTo] = useState<string | number>("all");

    useEffect(() => {
        const loadData = async () => {
            try {
                const [sData, uData] = await Promise.all([getStatus(), getAllUsers()]);
                setStatuses(sData);
                setUsers(uData);
            } catch (e) { console.error(e); }
        };
        loadData();
    }, []);

    useEffect(() => {
        const filtered = tickets.filter(t => {
            const matchesSearch = t.subject.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusId === "all" || t.status_id === statusId;
            const matchesAgent = assignedTo === "all" || t.assigned_to === assignedTo;
            return matchesSearch && matchesStatus && matchesAgent;
        });
        onFilteredTickets(filtered);
    }, [search, statusId, assignedTo, tickets]);

    return (
        <Paper elevation={0} sx={{ p: 2, mb: 3, borderRadius: 3, border: '1px solid #E2E8F0', bgcolor: 'white' }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
                <TextField
                    fullWidth
                    size="small"
                    placeholder="חיפוש חופשי..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    InputProps={{ 
                        startAdornment: <InputAdornment position="start"><Search sx={{ color: '#64748B' }} /></InputAdornment> 
                    }}
                    sx={{ bgcolor: '#F8FAFC', borderRadius: 2, '& fieldset': { border: 'none' } }}
                />

                <FormControl size="small" sx={{ minWidth: 160 }}>
                    <InputLabel><Stack direction="row" alignItems="center" gap={1}><FilterList fontSize="small"/> סטטוס</Stack></InputLabel>
                    <Select value={statusId} label="סטטוס" onChange={(e) => setStatusId(e.target.value)}>
                        <MenuItem value="all">כל הסטטוסים</MenuItem>
                        {statuses.map(s => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
                    </Select>
                </FormControl>

                {showUserFilters && user?.role === 'admin' && (
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                        <InputLabel>סוכן מטפל</InputLabel>
                        <Select value={assignedTo} label="סוכן מטפל" onChange={(e) => setAssignedTo(e.target.value)}>
                            <MenuItem value="all">כל הסוכנים</MenuItem>
                            {users.filter(u => u.role !== 'customer').map(u => (
                                <MenuItem key={u.id} value={u.id}>{u.name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                )}
            </Stack>
        </Paper>
    );
};

export default TicketFilters;