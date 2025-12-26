import { createBrowserRouter, Navigate } from "react-router-dom";
import StartPage from "../pages/startPage";
import Login from "../pages/login";
import Register from "../pages/register";
import Dashboard from "../pages/dashboard";
import Header from "../components/Header";
import { useAuth } from "../context/authContext";
import { TicketProvider } from "../context/ticketContext";
import { JSX } from "react";

const ProtectedRoute = ({ children, allowedRoles }: { children: JSX.Element, allowedRoles?: string[] }) => {
    const { loading, user } = useAuth();
    const token = localStorage.getItem('token');

    if (loading) return null;
    if (!token) return <Navigate to="/login" replace />;

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <TicketProvider>
            <Header />
            <main style={{ minHeight: 'calc(100vh - 64px)', backgroundColor: '#F8FAFC' }}>
                {children}
            </main>
        </TicketProvider>
    );
}

const AppRouter = createBrowserRouter([
    { path: "/", element: <StartPage /> },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    {
        path: "/dashboard",
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>
    },
    {
        path: "/tickets",
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>
    },
    {
        
        path: "/tickets/new",
        element: <ProtectedRoute allowedRoles={['customer']}><Dashboard /></ProtectedRoute>
    },
    {
        path: "/tickets/:id",
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>
    },
    {
        path: "*",
        element: <div style={{ textAlign: 'center', padding: '50px' }}><h1>404</h1><p>הדף לא נמצא</p></div>
    }
]);

export default AppRouter;