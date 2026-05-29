import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData, responseDataOr } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';

import type {
    AddEmployeeRequestDto,
    CompanyDetailResponseDto,
    CompanyListResponseDto,
    EmployeeDetailResponseDto,
    EmployeeListResponseDto,
} from '../types/company.types';

const EMPTY_COMPANY_LIST: CompanyListResponseDto = { companies: [] };
const EMPTY_EMPLOYEE_LIST: EmployeeListResponseDto = { employees: [] };

export const companyApi = {
    getCompanies: async (): Promise<CompanyListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<CompanyListResponseDto>>('/companies');
        return responseDataOr(response, EMPTY_COMPANY_LIST);
    },

    getEmployees: async (companyId: string): Promise<EmployeeListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<EmployeeListResponseDto>>(
            `/companies/${companyId}/employees`
        );
        return responseDataOr(response, EMPTY_EMPLOYEE_LIST);
    },

    getEmployeeDetail: async (
        companyId: string,
        userId: string
    ): Promise<EmployeeDetailResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<EmployeeDetailResponseDto>>(
            `/companies/${companyId}/employees/${userId}`
        );
        return responseData(response);
    },

    removeEmployee: async (companyId: string, userId: string): Promise<void> => {
        await axiosInstance.delete(`/companies/${companyId}/employees/${userId}`);
    },

    getCompanyDetail: async (companyId: string): Promise<CompanyDetailResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<CompanyDetailResponseDto>>(
            `/companies/${companyId}`
        );
        return responseData(response);
    },

    addEmployee: async (
        companyId: string,
        data: AddEmployeeRequestDto
    ): Promise<void> => {
        await axiosInstance.post(`/companies/${companyId}/employees`, data);
    },
};
