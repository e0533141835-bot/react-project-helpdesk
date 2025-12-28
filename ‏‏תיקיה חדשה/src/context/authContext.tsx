import { createContext, useEffect, useReducer, type ReactNode, useContext } from "react";
import type { User } from "../components/interfaces";
import { ConnectedUser } from "../services/authService";

interface AuthState {
  user: User | undefined;
  loading: boolean;
}

type AuthAction =
  | { type: "LOGIN"; payload: { user: User; token: string } }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USER"; payload: User | undefined };

interface AuthContextType {
  login: (userData: User, token: string) => void;
  logout: () => void;
  user: User | undefined;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const initialState: AuthState = {
  user: undefined,
  loading: true
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      localStorage.setItem("token", action.payload.token);
      return { ...state, user: action.payload.user };
    case "LOGOUT":
      localStorage.removeItem("token");
      return { ...state, user: undefined };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_USER":
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const response = await ConnectedUser();
          dispatch({ type: "SET_USER", payload: response });
        } catch (error) {
          console.error("Authentication failed", error);
          dispatch({ type: "LOGOUT" });
        }
      }
      dispatch({ type: "SET_LOADING", payload: false });
    };

    fetchUser();
  }, []);

  const login = (userData: User, token: string) => {
    dispatch({ type: "LOGIN", payload: { user: userData, token } });
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: "SET_LOADING", payload: loading });
  };

  return (
    <AuthContext.Provider
      value={{
        login,
        logout,
        user: state.user,
        loading: state.loading,
        setLoading
      }}
    >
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