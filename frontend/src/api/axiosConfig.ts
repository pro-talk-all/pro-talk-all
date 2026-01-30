import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api', // 환경변수가 없으면 기본값 /api 사용
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
