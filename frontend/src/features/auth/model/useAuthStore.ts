import { create } from 'zustand';
import { setAccessToken, registerLogoutCallback } from '@/shared/api/axiosInstance';
import { toast } from 'sonner';
import { authApi } from '../api/authApi';
import type { UserInfo } from './types';

interface AuthState {
    isAuthenticated: boolean;
    userInfo: UserInfo | null;
    isLoading: boolean;

    login: (token: string, user: UserInfo) => void;
    logout: () => void;
    setUserInfo: (user: UserInfo | null) => void;
    initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => {
    const clearSession = () => {
        setAccessToken(null);
        set({ isAuthenticated: false, userInfo: null });
    };

    return {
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
                await authApi.logout();
            } catch {
                // Local logout should proceed even if the server-side request fails.
            }

            clearSession();
            window.location.href = '/';
        },

        initAuth: async () => {
            registerLogoutCallback(() => {
                clearSession();
                toast.error("세션이 만료되었습니다. 다시 로그인해주세요.");
            });

            try {
                const { accessToken } = await authApi.refresh();
                setAccessToken(accessToken);

                const user = await authApi.getCurrentUser();
                set({ isAuthenticated: true, userInfo: user });
            } catch {
                clearSession();
            } finally {
                set({ isLoading: false });
            }
        }
    };
});
