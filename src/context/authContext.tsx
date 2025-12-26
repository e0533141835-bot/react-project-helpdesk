
import { createContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../components/interfaces";
import { useContext } from "react";
import { ConnectedUser } from "../services/authService";

interface AuthContextType {
    login: (userData: User, token: string) => void;
    logout: () => void;
    user: User | undefined;
    loading: boolean;
    setLoading: (loading: boolean) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | undefined>(undefined);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const response = await ConnectedUser();
                    setUser(response);
                } catch (error) {
                    console.error("Authentication failed", error);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        };

        fetchUser();
    }, []);

    const login = (userData: User, token: string) => {
        localStorage.setItem('token', token);
        setUser({ ...userData });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(undefined);
    };

    return (
        <AuthContext.Provider value={{ login, logout, user, loading, setLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}

export default AuthProvider;