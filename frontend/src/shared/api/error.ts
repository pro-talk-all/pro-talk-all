import axios from 'axios';
import type { ResponseDto } from '@/shared/types/response.types';

export const getApiErrorResponse = (error: unknown) => {
    if (!axios.isAxiosError<ResponseDto<unknown>>(error)) {
        return undefined;
    }

    return error.response;
};

export const getApiErrorDetails = (error: unknown) => {
    const response = getApiErrorResponse(error);

    return {
        hasResponse: Boolean(response),
        status: response?.status,
        message: response?.data?.message,
    };
};

export const getApiErrorMessage = (
    error: unknown,
    fallbackMessage: string,
    networkMessage = '서버에 연결할 수 없습니다.'
) => {
    const { hasResponse, message } = getApiErrorDetails(error);
    return message ?? (hasResponse ? fallbackMessage : networkMessage);
};
