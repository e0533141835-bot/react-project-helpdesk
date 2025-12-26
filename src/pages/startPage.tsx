import React from 'react';
import { Box, Button, Container, Stack, Typography, useTheme } from '@mui/material';
import { AdminPanelSettingsOutlined, ArrowForwardIos } from '@mui/icons-material';
import { Link } from "react-router-dom";

const StartPage: React.FC = () => {
  const theme = useTheme();

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      background: 'radial-gradient(circle at 2% 10%, rgba(37, 99, 235, 0.05) 0%, transparent 50%), radial-gradient(circle at 98% 90%, rgba(15, 23, 42, 0.05) 0%, transparent 50%)'
    }}>
      <Container maxWidth="lg">
        <Stack direction="column" spacing={8} alignItems="center" textAlign="center">
          
          {/* Logo Section */}
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box sx={{ bgcolor: '#0F172A', p: 1, borderRadius: 2, display: 'flex' }}>
              <AdminPanelSettingsOutlined sx={{ color: '#fff', fontSize: 28 }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: 2, color: '#0F172A', textTransform: 'uppercase' }}>
              Elite Support
            </Typography>
          </Stack>

          <Box sx={{ maxWidth: 850 }}>
            <Typography variant="h1" sx={{
              fontWeight: 800,
              color: '#0F172A',
              fontSize: { xs: '3.5rem', md: '5.5rem' },
              lineHeight: 1,
              mb: 3,
              letterSpacing: '-0.02em'
            }}>
              Exceptional Service <br />
              <span style={{ 
                background: 'linear-gradient(90deg, #2563EB, #7DD3FC)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>Redefined.</span>
            </Typography>

            <Typography variant="h5" sx={{ color: '#64748B', fontWeight: 400, lineHeight: 1.6, mb: 5, maxWidth: 600, mx: 'auto' }}>
              The all-in-one portal for high-performance teams to deliver seamless customer care and professional support management.
            </Typography>

            <Button
              component={Link}
              to="/login"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIos sx={{ fontSize: '14px !important' }} />}
              sx={{
                borderRadius: '12px',
                px: 5,
                py: 2,
                backgroundColor: '#0F172A',
                fontSize: '1.1rem',
                fontWeight: 700,
                boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1)',
                '&:hover': {
                  backgroundColor: '#1E293B',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.2s'
                },
              }}
            >
              Access Portal
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default StartPage;