
export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    name: string;
    email: string;
    password: string;
}

export interface TicketFormData {
    subject: string;
    description: string;
    status_id: number;
    priority_id: number;
   
    assigned_to: number;
}


export interface ResponseComment {
    id: number;
    ticket_id: number;
    author_id: number;
    content: string;
    author_name: string;
    author_email: string;
    created_at: string;
} 

export interface EditTickets{
    status_id: number;
    priority_id?: number;
    assigned_to?: number|null;
}
export interface GetStatus{
    id: number;
    name: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'customer' | 'agent';
}

export interface ResponseTicket {
    id: number;
    subject: string;
    description: string;
    status_id: number;
    priority_id: number;
    created_at: string;
    status_name: string;
    priority_name: string;
    created_by_name: string;
    created_by: number; 
    assigned_to_name: string | null;
    assigned_to: number | null;
}
export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role: "customer" | "agent" | "admin";
}