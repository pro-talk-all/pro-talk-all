import type { AxiosResponse } from 'axios';
import type { ResponseDto } from '@/shared/types/response.types';

export const responseData = <T>(response: AxiosResponse<ResponseDto<T>>) => response.data.data;

export const responseDataOr = <T>(response: AxiosResponse<ResponseDto<T>>, fallback: T) => {
    return response.data.data ?? fallback;
};
