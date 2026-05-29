import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';
import { responseData } from '@/shared/api/response';
import type { AuthTokenResponse } from '@/shared/types/auth.types';
import type { ResponseDto } from '@/shared/types/response.types';

const SESSION_EXPIRED_REDIRECT_DELAY_MS = 100;
const REFRESH_SKIPPED_PATHS = ['/auth/login', '/auth/refresh'];

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

let accessToken: string | null = null;
let logoutCallback: (() => void) | null = null;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

export const getAccessToken = () => {
    return accessToken;
};

export const registerLogoutCallback = (callback: () => void) => {
    logoutCallback = callback;
};

const handleSessionExpired = () => {
    setAccessToken(null);

    if (logoutCallback) {
        logoutCallback();
        return;
    }

    toast.error("세션이 만료되었습니다. 다시 로그인해주세요.", {
        description: "장시간 미사용으로 자동 로그아웃 되었습니다.",
        duration: 4000,
    });

    setTimeout(() => {
        window.location.href = '/login';
    }, SESSION_EXPIRED_REDIRECT_DELAY_MS);
};

const isAuthRefreshCandidate = (error: AxiosError) => error.response?.status === 401;

const shouldSkipTokenRefresh = (url?: string) => (
    Boolean(url && REFRESH_SKIPPED_PATHS.some((path) => url.includes(path)))
);

const refreshAccessToken = async () => {
    const refreshResponse = await axiosInstance.post<ResponseDto<AuthTokenResponse>>('/auth/refresh');
    return responseData(refreshResponse).accessToken;
};

export const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

axiosInstance.interceptors.request.use(
    (config) => {
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as RetryableRequestConfig | undefined;

        if (isAuthRefreshCandidate(error) && originalRequest && !originalRequest._retry) {
            if (shouldSkipTokenRefresh(originalRequest.url)) {
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            try {
                const newAccessToken = await refreshAccessToken();
                setAccessToken(newAccessToken);

                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return axiosInstance(originalRequest);
            } catch {
                handleSessionExpired();
            }

            return Promise.reject(error);
        }
        return Promise.reject(error);
    }
);
