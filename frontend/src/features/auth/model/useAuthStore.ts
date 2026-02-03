import { create } from 'zustand';
import api, { setAccessToken, registerLogoutCallback } from '@/shared/api/axiosInstance';
import { toast } from 'sonner';
import type { UserInfo } from './types';

interface AuthState {
    isAuthenticated: boolean;
    userInfo: UserInfo | null;
    isLoading: boolean;

    // Actions
    login: (token: string, user: UserInfo) => void;
    logout: () => void;
    setUserInfo: (user: UserInfo | null) => void;
    initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    userInfo: null,
    isLoading: true,

    login: (token: string, user: UserInfo) => {
        setAccessToken(token);
        set({ isAuthenticated: true, userInfo: user });
    },

    setUserInfo: (user) => set({ userInfo: user }),

    logout: async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error("Logout failed", error);
        }
        setAccessToken(null);
        set({ isAuthenticated: false, userInfo: null });
        window.location.href = '/'; // 로그아웃 후 홈 페이지로 리디렉션
    },

    initAuth: async () => {
        // Register logout callback for axios interceptor
        registerLogoutCallback(() => {
            setAccessToken(null);
            set({ isAuthenticated: false, userInfo: null });
            toast.error("세션이 만료되었습니다. 다시 로그인해주세요.");
        });

        try {
            // Attempt Silent Refresh
            const response = await api.post('/auth/refresh');
            if (response.data.code === 'SUCCESS' && response.data.data) {
                const { accessToken } = response.data.data;
                setAccessToken(accessToken);

                // Fetch User Info
                try {
                    const userRes = await api.get('/users/', {
                        headers: { Authorization: `Bearer ${accessToken}` }
                    });
                    // ResponseDto wrapper - extract .data.data
                    const userData = userRes.data.data ?? userRes.data;
                    set({ isAuthenticated: true, userInfo: userData });
                } catch (e) {
                    console.error("Failed to fetch user info on init", e);
                    setAccessToken(null);
                    set({ isAuthenticated: false, userInfo: null });
                }
            }
        } catch (error) {
            console.log(error);
        } finally {
            set({ isLoading: false });
        }
    }
}));
