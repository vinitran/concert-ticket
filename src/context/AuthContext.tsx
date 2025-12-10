"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
    // Add other user fields as expected from your backend
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3030/api/v1';

function AuthContent({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Re-hydrate session on mount
    useEffect(() => {
        const token = localStorage.getItem('access_token');
        const userData = localStorage.getItem('user_data');
        if (token && userData) {
            try {
                setUser(JSON.parse(userData));
            } catch (e) {
                console.error("Failed to parse user data", e);
                localStorage.removeItem('access_token');
                localStorage.removeItem('user_data');
            }
        }
    }, []);

    const login = (token: string, newUser: User) => {
        localStorage.setItem('access_token', token);
        localStorage.setItem('user_data', JSON.stringify(newUser));
        setUser(newUser);
    };

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user_data');
        setUser(null);
        router.refresh();
    };

    const handleOAuthCallback = async (state: string, code: string) => {
        if (window.history.state?.processedCode === code) return;

        try {
            const callbackUrl = `${API_BASE_URL}/auth/google/callback?state=${state}&code=${code}`;
            console.log('📡 Calling backend callback:', callbackUrl);

            const response = await fetch(callbackUrl);
            if (!response.ok) throw new Error('Failed to exchange code');

            const result = await response.json();
            const data = result.data || result;

            if (data.token && data.user) {
                login(data.token, data.user);
                const newUrl = window.location.pathname;
                window.history.replaceState({ processedCode: code }, '', newUrl);
                console.log("✅ OAuth Successful");
            }
        } catch (err) {
            console.error("OAuth Callback Failed", err);
        }
    };

    // Handle OAuth Callback Logic (Global listener)
    useEffect(() => {
        const state = searchParams.get('state');
        const code = searchParams.get('code');
        const errorParam = searchParams.get('error');

        if (errorParam) {
            console.error("OAuth Error", errorParam);
            return;
        }

        if (state && code) {
            handleOAuthCallback(state, code);
        }
    }, [searchParams]);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function AuthProvider({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={null}>
            <AuthContent>{children}</AuthContent>
        </Suspense>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
