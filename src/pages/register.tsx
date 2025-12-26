import React from 'react';
import { Box, Container, Paper, Typography, Avatar } from '@mui/material';
import { PersonAddOutlined } from '@mui/icons-material';
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/authForm";
import type { LoginFormData, RegisterFormData } from "../components/interfaces";
import { useAuth } from "../context/authContext";
import { loginUser, RegisterUser } from "../services/authService";

const Register: React.FC = () => {
    const { login, setLoading } = useAuth();
    const navigate = useNavigate();

    const onRegister = async (data: RegisterFormData) => {
        setLoading(true);
        try {
            await RegisterUser(data);
            const result = await loginUser({ email: data.email, password: data.password });
            login(result.user, result.token);
            navigate("/dashboard");
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    const onSubmit = (data: RegisterFormData | LoginFormData) => {
        if ("name" in data) {
            onRegister(data);
        }
    }

    return (
        <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', py: 8 }}>
            <Container maxWidth="sm">
                <Paper 
                    elevation={0} 
                    sx={{ 
                        p: { xs: 4, md: 6 }, 
                        borderRadius: 6, 
                        textAlign: 'center',
                        border: '1px solid #E2E8F0',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05)'
                    }}
                >
                    <Avatar sx={{ m: '0 auto 20px', bgcolor: '#0F172A', width: 56, height: 56 }}>
                        <PersonAddOutlined />
                    </Avatar>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#0F172A' }}>
                        Create Account
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        הצטרף לצוות ה-Elite Support והתחל לנהל פניות
                    </Typography>

                    <AuthForm type="register" onSubmit={onSubmit} />
                </Paper>
            </Container>
        </Box>
    );
}

export default Register;