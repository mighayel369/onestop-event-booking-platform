import { createContext, useContext, useEffect, useState, type ReactNode, } from "react";
import { authService } from "../features/auth/authService.js";
import type { User } from "../types/auth.types.js";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<User>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const token = sessionStorage.getItem("accessToken");
            console.log(token)
            if (!token) {
                setLoading(false);
                return;
            }
            
            try {
                const currentUser = await authService.getMe();
                console.log(currentUser)
                setUser(currentUser);
            } catch {
                sessionStorage.removeItem("accessToken");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        void loadUser();
    }, []);

    const login = async (email: string, password: string): Promise<User> => {
        const result = await authService.login(email, password);

        sessionStorage.setItem("accessToken", result.accessToken);
        setUser(result.user);

        return result.user;
    };

    const logout = () => {
        sessionStorage.removeItem("accessToken");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: Boolean(user),
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};