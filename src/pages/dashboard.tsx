import AdminDashboard from '../components/adminDashboard';
import AgentDashboard from '../components/agentDashboard';
import UserDasboard from '../components/userDashboard';
import { useAuth } from '../context/authContext';
import { TicketProvider } from '../context/ticketContext';
interface dashboardProps {

}

const Dashboard: React.FunctionComponent<dashboardProps> = () => {
    const { user } = useAuth();
    return (
        <TicketProvider>
            {user?.role == 'customer' ? <UserDasboard /> : user?.role == 'agent' ? <AgentDashboard /> : <AdminDashboard />}
        </TicketProvider>
    );
}

export default Dashboard;