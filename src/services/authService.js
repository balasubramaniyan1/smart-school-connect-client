
import api from "./api";

// Send registration details to the backend.
export const signupUser = async (userData) => {
    const response = await api.post("/api/auth/signup", userData);
    return response.data;
};

// Send login details to the backend.
export const loginUser = async (loginData) => {
    const response = await api.post("/api/auth/login", loginData);
    return response.data;
};

// Fetch the currently logged-in user's profile.
export const getCurrentUser = async () => {
    const response = await api.get("/api/auth/me");
    return response.data;
};
