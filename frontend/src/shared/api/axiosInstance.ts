import axios from 'axios';
import { toast } from 'sonner';

// Access Token을 메모리에 저장 (보안 강화)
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

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // 쿠키(Refresh Token) 전송을 위해 필수
});

// 요청 인터셉터: 메모리에 있는 토큰 주입
api.interceptors.request.use(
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

// 응답 인터셉터
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // 401 에러 감지
        if (error.response?.status === 401 && !originalRequest._retry) {
            console.log('[Axios] 401 Detected. Attempting Silent Refresh...');

            // 로그인 또는 토큰 갱신 요청에서 발생한 401은 무시
            if (originalRequest.url?.includes('/auth/login') || originalRequest.url?.includes('/auth/refresh')) {
                console.log(`[Axios] 401 on ${originalRequest.url}. Ignoring refresh.`);
                return Promise.reject(error);
            }

            originalRequest._retry = true; // 재시도 방지 루프

            try {
                // 토큰 재발급 시도 (Refresh Token은 쿠키에 있으므로 자동으로 전송됨)
                console.log('[Axios] Calling /auth/refresh...');
                const refreshResponse = await api.post('/auth/refresh');
                console.log('[Axios] Refresh Response:', refreshResponse.data);

                if (refreshResponse.data.code === 'SUCCESS' && refreshResponse.data.data) {
                    const newAccessToken = refreshResponse.data.data.accessToken;
                    console.log('[Axios] Refresh Success. New Token:', newAccessToken);
                    setAccessToken(newAccessToken);

                    // 실패했던 요청의 헤더 업데이트
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

                    // 재시도
                    console.log('[Axios] Retrying original request...');
                    return api(originalRequest);
                } else {
                    console.error('[Axios] Refresh Failed: Code not SUCCESS');
                }
            } catch (refreshError) {
                console.error('[Axios] Refresh API Failed:', refreshError);
                // 재발급 실패 시 로그아웃 처리
                setAccessToken(null);

                if (logoutCallback) {
                    logoutCallback();
                } else {
                    // Fallback if no callback registered (e.g., outside React)
                    toast.error("세션이 만료되었습니다. 다시 로그인해주세요.", {
                        description: "장시간 미사용으로 자동 로그아웃 되었습니다.",
                        duration: 4000,
                    });
                    setTimeout(() => {
                        window.location.href = '/login';
                    }, 100);
                }
            }

            return Promise.reject(error);
        }
        return Promise.reject(error);
    }
);

export default api;
