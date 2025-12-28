import type { CreateUserPayload, EditTickets } from "../components/interfaces";
import api from "./basicApi";

export const getStatus = async () => {
    const response = await api.get('/statuses');
    return response.data;
};

export const getPriorities = async () => {
    const response = await api.get('/priorities');
    return response.data;
};

export const editTicket = async (ticketId: number, editData: EditTickets) => {
    const response = await api.patch(`/tickets/${ticketId}`, editData);
    return response.data;
};

export const updateTicket = editTicket;

export const getAllUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

export const deleteTicket = async (ticketId: number) => {
    const response = await api.delete(`/tickets/${ticketId}`);
    return response.data;
};

export const createUser = async (userData: CreateUserPayload) => {
    const response = await api.post('/users', userData);
    return response.data;
};

export const createPriority = async (priorityData: { name: string }) => {
    const response = await api.post('/priorities', priorityData);
    return response.data;
};

export const createStatus = async (statusData: { name: string }) => {
    const response = await api.post('/statuses', statusData);
    return response.data;
};