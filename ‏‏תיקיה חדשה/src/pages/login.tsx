import { Box, Container, Paper, Typography, Avatar } from '@mui/material';
import { LockOutlined } from '@mui/icons-material';
import AuthForm from "../components/authForm";
import { loginUser } from "../services/authService";
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import type { LoginFormData } from '../components/interfaces';

const Login = () => {
    const { login, setLoading } = useAuth();
    const navigate = useNavigate();

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true);

        try {
            const response = await loginUser(data);
            login(response.user, response.token);
            navigate("/dashboard");
        } catch (error: unknown) {
            console.error("Login failed", error);

            if (axios.isAxiosError(error) && error.response?.status === 401) {
                navigate("/register");
            }
        } finally {
            setLoading(false);
        }
    };
    return (
        <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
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
                    <Avatar sx={{ m: '0 auto 20px', bgcolor: '#2563EB', width: 56, height: 56 }}>
                        <LockOutlined />
                    </Avatar>

                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#0F172A' }}>
                        Welcome Back
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        התחבר למערכת הניהול שלך
                    </Typography>

                    <AuthForm type="login" onSubmit={onSubmit} />
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;
