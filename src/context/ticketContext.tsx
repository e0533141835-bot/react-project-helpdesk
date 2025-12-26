

import { getAllTickets } from "../services/clientService";
import Swal from 'sweetalert2';
import type { ResponseTicket } from "../components/interfaces";
import { createContext, useEffect, useState, type ReactNode } from "react";

interface TicketContextProps {
    tickets: ResponseTicket[];
    getTickets: () => Promise<void>;
    loading: boolean;
    error: string | null;
}

export const TicketContext = createContext<TicketContextProps | null>(null);

export const TicketProvider = ({ children }: { children: ReactNode }) => {
    const [tickets, setTickets] = useState<ResponseTicket[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const getTickets = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllTickets();
            setTickets(data || []);
        } catch (err) {
            const msg = "נכשל בטעינת הפניות מהשרת";
            setError(msg);
            
            Swal.fire({
                icon: 'error',
                title: 'שגיאת מערכת',
                text: msg,
                confirmButtonColor: '#0F172A',
            });
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTickets();
    }, []);

    return (
        // מעבירים את כל הערכים שמוגדרים ב-Interface
        <TicketContext.Provider value={{ tickets, getTickets, loading, error }}>
            {children}
        </TicketContext.Provider>
    );
};

export default TicketProvider;