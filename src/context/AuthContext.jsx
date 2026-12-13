import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
function readUser() {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(readUser);
    function login(token, userData) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    }
    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    }
    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const value = useContext(AuthContext);
    if (!value) throw new Error('useAuth debe usarse dentro de AuthProvider');
    return value;
}
