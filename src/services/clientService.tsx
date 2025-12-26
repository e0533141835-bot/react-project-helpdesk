import type {   TicketFormData } from '../components/interfaces';
import api from '../services/basicApi';


export const getAllTickets = async () => {
    const response = await api.get(`/tickets`);
    return response.data;
}

export const addTicket = async (ticketData: TicketFormData) => {
    const response = await api.post('/tickets', { ...ticketData });
    return response.data;
}

export const getAllComments = async (ticketId: number) => {
    const response = await api.get(`/tickets/${ticketId}/comments`);
    return response.data;
}

export const addComment = async (ticketId: number, content: string) => {
    const response = await api.post(`/tickets/${ticketId}/comments`, { content  });
    return response.data;
}