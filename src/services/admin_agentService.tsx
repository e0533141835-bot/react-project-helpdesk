// import axios from "axios";
// import type { EditTickets } from "../components/interfaces";
// import api from "./basicApi";

// export const getStatus = async () => {
//     const response = await api.get('/statuses');
//     return response.data;
// }
// export const getPriorities = async () => {
//     const response = await api.get('/priorities');
//     return response.data;
// }
// export const editTicket = async (ticketId: number, editData: EditTickets) => {
//     const response = await api.patch(`/tickets/${ticketId}`, { ...editData });
//     return response.data;
// }
// export const getAllUsers = async () => {
//     const response = await api.get('/users');
//     return response.data;
// }
// export const deleteTicket = async (ticketId: number) => {
//     const response = await api.delete(`/tickets/${ticketId}`);
//     return response.data;
// }

// export const createUser = async (userData: any) => {
//     const response = await api.post('/users', userData);
//     return response.data;
// }

// export const createStatus = async (statusData: { name: string }) => {
//     const response = await api.post('/statuses', statusData);
//     return response.data;
// };

// export const updateTicket = async (id: number, data: any) => {
//     const token = localStorage.getItem('token');
//     const response = await axios.patch(`http://localhost:4000/tickets/${id}`, data, {
//         headers: {
//             Authorization: `Bearer ${token}`
//         }
//     });
//     return response.data;
// };


import type { EditTickets } from "../components/interfaces";
import api from "./basicApi";

export const getStatus = async () => {
    const response = await api.get('/statuses');
    return response.data;
};

export const getPriorities = async () => {
    const response = await api.get('/priorities');
    return response.data;
};

// פונקציה אחת אחידה שמשתמשת ב-api (עם האינטרספטור)
export const editTicket = async (ticketId: number, editData: EditTickets) => {
    const response = await api.patch(`/tickets/${ticketId}`, editData);
    return response.data;
};

// תאימות לאחור למקרה שקראת לה בשם אחר
export const updateTicket = editTicket;

export const getAllUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

export const deleteTicket = async (ticketId: number) => {
    const response = await api.delete(`/tickets/${ticketId}`);
    return response.data;
};

export const createUser = async (userData: any) => {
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