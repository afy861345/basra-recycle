import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [userId, setUserId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        try {
            return saved ? JSON.parse(saved) : null;
        } catch (e) {
            return null;
        }
    });
    useEffect(() => {
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUser(decoded);
                setUserId(decoded.id);
                localStorage.setItem("user", JSON.stringify(decoded));
            } catch (error) {
                console.error("Invalid token");
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                setToken(null);
                setUserId(null);
                setUser(null);
            }
        } else {
            setUserId(null);
            setUser(null);
        }

        setLoading(false);
    }, [token]);



    const login = (newToken) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUserId(null);
        setUser(null);
    };

    return (
        <UserContext.Provider
            value={{
                token,
                userId,
                user,
                loading,
                login,
                logout,

            }}
        >
            {children}
        </UserContext.Provider>
    );
};
