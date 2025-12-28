

// import { getAllTickets } from "../services/clientService";
// import Swal from 'sweetalert2';
// import type { ResponseTicket } from "../components/interfaces";
// import { createContext, useEffect, useState, type ReactNode } from "react";

// interface TicketContextProps {
//     tickets: ResponseTicket[];
//     getTickets: () => Promise<void>;
//     loading: boolean;
//     error: string | null;
// }

// export const TicketContext = createContext<TicketContextProps | null>(null);

// export const TicketProvider = ({ children }: { children: ReactNode }) => {
//     const [tickets, setTickets] = useState<ResponseTicket[]>([]);
//     const [loading, setLoading] = useState<boolean>(false);
//     const [error, setError] = useState<string | null>(null);

//     const getTickets = async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const data = await getAllTickets();
//             setTickets(data || []);
//         } catch (err) {
//             const msg = "נכשל בטעינת הפניות מהשרת";
//             setError(msg);
            
//             Swal.fire({
//                 icon: 'error',
//                 title: 'שגיאת מערכת',
//                 text: msg,
//                 confirmButtonColor: '#0F172A',
//             });
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         getTickets();
//     }, []);

//     return (
//         <TicketContext.Provider value={{ tickets, getTickets, loading, error }}>
//             {children}
//         </TicketContext.Provider>
//     );
// };

// export default TicketProvider;

import { getAllTickets } from "../services/clientService";
import Swal from "sweetalert2";
import type { ResponseTicket } from "../components/interfaces";
import { createContext, useEffect, useReducer, type ReactNode } from "react";

interface TicketState {
  tickets: ResponseTicket[];
  loading: boolean;
  error: string | null;
}

type TicketAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: ResponseTicket[] }
  | { type: "FETCH_ERROR"; payload: string };

interface TicketContextProps {
  tickets: ResponseTicket[];
  getTickets: () => Promise<void>;
  loading: boolean;
  error: string | null;
}

const initialState: TicketState = {
  tickets: [],
  loading: false,
  error: null
};

function ticketReducer(state: TicketState, action: TicketAction): TicketState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, tickets: action.payload, error: null };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export const TicketContext = createContext<TicketContextProps | null>(null);

export const TicketProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(ticketReducer, initialState);

  const getTickets = async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await getAllTickets();
      dispatch({ type: "FETCH_SUCCESS", payload: data || [] });
    } catch (err) {
      const msg = "נכשל בטעינת הפניות מהשרת";
      dispatch({ type: "FETCH_ERROR", payload: msg });

      Swal.fire({
        icon: "error",
        title: "שגיאת מערכת",
        text: msg,
        confirmButtonColor: "#0F172A"
      });
      console.error(err);
    }
  };

  useEffect(() => {
    void getTickets();
  }, []);

  return (
    <TicketContext.Provider
      value={{
        tickets: state.tickets,
        getTickets,
        loading: state.loading,
        error: state.error
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export default TicketProvider;