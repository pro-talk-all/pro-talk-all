import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types'; // Import shared type

import type {
    EmployeeListResponseDto,
    EmployeeDetailResponseDto,
    CompanyDetailResponseDto,
    CompanyListResponseDto,
    AddEmployeeRequestDto,
} from '../types/company.types';

// ============================================
// 기업 관리자 API
// ============================================

export const companyApi = {
    /**
     * 기업 전체 조회
     */
    getCompanies: async (): Promise<CompanyListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<CompanyListResponseDto>>('/companies');
        return response.data.data ?? { companies: [] };
    },

    /**
     * 기업 직원 목록 조회
     * @param companyId 기업 ID (UUID)
     */
    getEmployees: async (companyId: string): Promise<EmployeeListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<EmployeeListResponseDto>>(
            `/companies/${companyId}/employees`
        );
        return response.data.data ?? { employees: [], totalCount: 0, page: 0, pageSize: 10 };
    },

    /**
     * 직원 상세 정보 조회
     * @param companyId 기업 ID
     * @param userId 직원 ID
     */
    getEmployeeDetail: async (
        companyId: string,
        userId: string
    ): Promise<EmployeeDetailResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<EmployeeDetailResponseDto>>(
            `/companies/${companyId}/employees/${userId}`
        );
        return response.data.data;
    },

    /**
     * 직원 제거 (퇴사 처리)
     * @param companyId 기업 ID
     * @param userId 직원 ID
     */
    removeEmployee: async (companyId: string, userId: string): Promise<void> => {
        await axiosInstance.delete(`/companies/${companyId}/employees/${userId}`);
    },

    /**
     * 기업 상세 정보 조회
     * @param companyId 기업 ID
     */
    getCompanyDetail: async (companyId: string): Promise<CompanyDetailResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<CompanyDetailResponseDto>>(
            `/companies/${companyId}`
        );
        return response.data.data;
    },

    /**
     * 직원 추가
     * @param companyId 기업 ID
     * @param data 직원 정보
     */
    addEmployee: async (
        companyId: string,
        data: AddEmployeeRequestDto
    ): Promise<void> => {
        await axiosInstance.post(`/companies/${companyId}/employees`, data);
    },
};

