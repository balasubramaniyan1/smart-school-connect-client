
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    signupUser,
    loginUser,
    getCurrentUser,
} from "../services/authService";

// Create the authentication context.
const AuthContext = createContext(null);

// Provide authentication information to the entire application.
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether a saved login session is still valid.
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await getCurrentUser();
                setUser(response.user);
            } catch (error) {
                localStorage.removeItem("token");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Register a user and save the returned login session.
    const signup = async (userData) => {
        const response = await signupUser(userData);

        localStorage.setItem("token", response.token);
        setUser(response.user);

        return response;
    };

    // Log in a user and save the returned login session.
    const login = async (loginData) => {
        const response = await loginUser(loginData);

        localStorage.setItem("token", response.token);
        setUser(response.user);

        return response;
    };

    // Clear the current login session.
    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                signup,
                login,
                logout,
                isAuthenticated: Boolean(user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to access authentication information.
export const useAuth = () => {
    return useContext(AuthContext);
};
