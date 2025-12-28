import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, TextField, FormControl, InputLabel, Select, MenuItem, Stack, Typography, Paper, Box } from "@mui/material";
import { Send } from "@mui/icons-material";
import { getPriorities } from "../services/admin_agentService";
import type { TicketFormData } from "./interfaces";

const AddTicket = ({ onSubmit }: { onSubmit: (data: TicketFormData) => void }) => {
    const { register, handleSubmit, setValue, formState: { errors } } = useForm<TicketFormData>();
    const [priorities, setPriorities] = useState<any[]>([]);

    useEffect(() => {
        getPriorities().then(data => {
            setPriorities(data);
            if (data.length > 0) setValue("priority_id", data[0].id);
        });
    }, []);

    return (
        <Box sx={{ p: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, textAlign: 'center' }}>פתיחת פנייה חדשה</Typography>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={3}>
                    <TextField
                        fullWidth
                        label="נושא הפנייה"
                        {...register("subject", { required: "חובה להזין נושא" })}
                        error={!!errors.subject}
                        helperText={errors.subject?.message}
                    />
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="תיאור הבעיה"
                        {...register("description", { required: "חובה להזין תיאור" })}
                        error={!!errors.description}
                        helperText={errors.description?.message}
                    />
                    <FormControl fullWidth>
                        <InputLabel>רמת דחיפות</InputLabel>
                        <Select label="רמת דחיפות" defaultValue="" {...register("priority_id", { required: true })}>
                            {priorities.map(p => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
                        </Select>
                    </FormControl>
                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<Send sx={{ transform: 'rotate(180deg)' }} />}
                        sx={{ py: 1.5, fontWeight: 700, borderRadius: 3, bgcolor: '#2563EB' }}
                    >
                        שלח פנייה לצוות
                    </Button>
                </Stack>
            </form>
        </Box>
    );
};
export default AddTicket;