import { type LoginFormData, type RegisterFormData, type User } from "../components/interfaces";
import api from "./basicApi";

export const loginUser = async (data: LoginFormData) => {
        const response = await api.post('auth/login', { ...data });
        return response.data;
   
}
export const RegisterUser = async (data: RegisterFormData) => {
    try {
        const response = await api.post('auth/register', { ...data });
        return response.data;
    }
    catch (error) {

    }
}

export const ConnectedUser = async (): Promise<User | undefined> => {
    try {
        const response = await api.get('auth/me');
        return response.data;
    }
    catch {

    }
}
