// 
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#0F172A' }, // כחול כהה (Midnight)
    secondary: { main: '#2563EB' }, // כחול "חי" (Royal Blue)
    background: { default: '#F8FAFC', paper: '#FFFFFF' },
    text: { primary: '#1E293B', secondary: '#64748B' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Assistant", "Inter", sans-serif',
    h5: { fontWeight: 800, color: '#0F172A' },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', fullWidth: true },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#F1F5F9',
            '& fieldset': { border: 'none' },
            '&.Mui-focused fieldset': { border: '2px solid #2563EB' },
          },
        },
      },
    },
  },
});