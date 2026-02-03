import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// ============================================
// 정책 API 타입 정의
// ============================================

/** 백엔드 정책 등록 요청 DTO */
export interface PolicyRegistRequestDto {
    year: number;
    version: string;
    reqDecCount: number;      // 필수 단어 수 (requiredWordCount)
    reqSimulCount: number;    // 필수 시뮬레이션 횟수 (requiredSimulationCount)
    minScore: number;
    effectiveFrom: string;    // 시작일 (YYYY-MM-DD)
    effectiveTo: string;      // 종료일 (YYYY-MM-DD)
}

/** 백엔드 정책 엔티티 */
export interface PolicyEntity {
    policyId: string;
    year: number;
    version: string;
    reqDecCount: number;
    reqSimulCount: number;
    minScore: number;
    effectiveFrom: string;
    effectiveTo: string;
    isActive: boolean;
    companyId: string;
}

/** 정책 리스트 응답 DTO */
export interface PolicyListResponseDto {
    companyId: string;
    policies: PolicyEntity[];
}

// ============================================
// 정책 API
// ============================================

export const policyApi = {
    /**
     * 기업 OJT 정책 목록 조회
     * GET /ojt/policy
     */
    getPolicies: async (): Promise<PolicyListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<PolicyListResponseDto>>(
            '/ojt/policy'
        );
        return response.data.data ?? { companyId: '', policies: [] };
    },

    /**
     * 기업 OJT 정책 등록
     * POST /ojt/policy
     */
    registerPolicy: async (data: PolicyRegistRequestDto): Promise<void> => {
        await axiosInstance.post('/ojt/policy', data);
    },

    /**
     * 컬쳐핏 조회
     * GET /companies/culture-fit
     */
    getCultureFit: async (): Promise<string> => {
        const response = await axiosInstance.get<ResponseDto<string>>('/companies/culture-fit');
        return response.data.data ?? '';
    },

    /**
     * 컬쳐핏 수정
     * PATCH /companies/culture-fit
     */
    updateCultureFit: async (cultureFit: string): Promise<void> => {
        await axiosInstance.patch('/companies/culture-fit', cultureFit, {
            headers: { 'Content-Type': 'text/plain' }
        });
    },
};
