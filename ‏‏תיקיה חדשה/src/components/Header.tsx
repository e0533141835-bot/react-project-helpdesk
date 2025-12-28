import { AppBar, Toolbar, Typography, Button, Container, Stack, Box, IconButton, Tooltip } from '@mui/material';
import { Logout, Dashboard, ConfirmationNumber, AddCircleOutline } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const Header = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    
    return (
        <AppBar position="sticky" sx={{ bgcolor: '#0F172A', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <Container maxWidth="xl">
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    
                    {/* Brand */}
                    <Stack direction="row" alignItems="center" spacing={1} component={Link} to="/tickets" sx={{ textDecoration: 'none' }}>
                        <Box sx={{ bgcolor: '#2563EB', p: 0.5, borderRadius: 1 }}>
                            <ConfirmationNumber sx={{ color: 'white' }} />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'white' }}>ELITE SUPPORT</Typography>
                    </Stack>

                    {/* Navigation */}
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Button color="inherit" component={Link} to="/tickets" startIcon={<Dashboard />}>
                            {user?.role === 'customer' ? 'הפניות שלי' : 'רשימת פניות'}
                        </Button>

                        {user?.role === 'customer' && (
                            <Button color="primary" variant="contained" component={Link} to="/tickets/new" startIcon={<AddCircleOutline />}>
                                פנייה חדשה
                            </Button>
                        )}

                        <Box sx={{ display: 'flex', alignItems: 'center', ml: 2, gap: 2 }}>
                            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                                <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }}>{user?.name}</Typography>
                                <Typography variant="caption" sx={{ color: '#64748B' }}>{user?.role?.toUpperCase()}</Typography>
                            </Box>
                            <Tooltip title="התנתק">
                                <IconButton onClick={handleLogout} sx={{ color: '#64748B', '&:hover': { color: '#EF4444' } }}>
                                    <Logout />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Stack>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Header;