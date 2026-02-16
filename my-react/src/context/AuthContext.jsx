import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token && token !== "undefined") {
            setUser({ token });
        } else {
            localStorage.removeItem('token');
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/api/auth/login', { email, password });
            console.log("Login successful, response data:", response.data);

            // Debugging the actual structure
            // const keys = Object.keys(response.data).join(', ');
            // alert(`Login Response Keys: ${keys}`); // Removed debugging alert

            const token = response.data.token || (response.data.data && response.data.data.token);
            if (!token) {
                // alert(`Login failed: Token missing. Data: ${JSON.stringify(response.data)}`);
                throw new Error("No token received from server");
            }
            localStorage.setItem('token', token);
            setUser({ token });

            return { success: true };
        } catch (error) {
            console.error("Login failed", error);
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (name, email, password) => {
        try {
            // Assuming register endpoint exists or just login after register
            // User request didn't specify register endpoint, but usually it's /api/auth/register or similar
            // Reviewing requirements: "Implement Login and Register pages."
            // "Login Endpoint: POST /api/auth/login"
            // No register endpoint specified. I will assume /api/auth/register or Mock it.
            // Wait, "Do not use any mock data or static data."
            // If register functionality is required but no endpoint provided, I should ask or assume standard.
            // I'll assume POST /api/auth/register for now.
            await api.post('/api/auth/register', { name, email, password });
            return { success: true };
        } catch (error) {
            console.error("Registration failed", error);
            return { success: false, message: error.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
