import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';
import type { PolicyEntity } from '@/features/companySetting/api/policyApi';

// ============================================
// OJT Progress 타입 정의
// ============================================

/** OJT 진행 상황 DTO */
export interface OjtProgressDto {
    progressId: string;
    passDeckCount: number;
    simulCount: number;
    totalScore: number;
    completedAt: string | null;
    isActive: boolean;
    userId: string;
    policyId: string;
}

/** 기업 OJT 진행 상황 리스트 응답 DTO */
export interface CompanyOjtProgressListResponseDto {
    progressList: OjtProgressDto[];
}

/** 유저 OJT 진행 상황 리스트 응답 DTO */
export interface UserOjtProgressListResponseDto {
    progressList: OjtProgressDto[];
}

// ============================================
// OJT Certification 타입 정의
// ============================================

/** OJT 인증서 DTO */
export interface OjtCertificationDto {
    certificationId: string;
    policyId?: string;
    finalScore?: number;
    issuedAt: string;
    companyName?: string;
}

/** 유저 OJT 인증서 응답 DTO */
export interface UserOjtCertificationResponseDto {
    certifications: OjtCertificationDto[];
}

// ============================================
// OJT API
// ============================================

export const ojtApi = {
    toLocalDateTimeString: (date: Date): string => {
        const pad = (n: number) => String(n).padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    },
    /**
     * 기업 임직원 OJT 진행상황 리스트 조회
     * GET /ojt/progress
     */
    getCompanyOjtProgressList: async (): Promise<CompanyOjtProgressListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<CompanyOjtProgressListResponseDto>>(
            '/ojt/progress'
        );
        return response.data.data ?? { progressList: [] };
    },

    /**
     * 특정 임직원 OJT 진행상황 조회
     * GET /ojt/progress/{userId}
     */
    getUserOjtProgress: async (userId: string): Promise<UserOjtProgressListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<UserOjtProgressListResponseDto & {
            userProgresses?: OjtProgressDto[];
        }>>(
            `/ojt/progress/${userId}`
        );
        const data = response.data.data;
        return {
            progressList: data?.progressList ?? data?.userProgresses ?? [],
        };
    },

    /**
     * 유저 OJT 인증서 조회
     * GET /ojt/certification/{userId}
     */
    getUserCertifications: async (userId: string): Promise<UserOjtCertificationResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<UserOjtCertificationResponseDto & {
            userCertifications?: OjtCertificationDto[];
        }>>(
            `/ojt/certification/${userId}`
        );
        const data = response.data.data;
        return {
            certifications: data?.certifications ?? data?.userCertifications ?? [],
        };
    },

    /**
     * OJT 인증서 발급 (수료 처리)
     * POST /ojt/certification/{userId}
     */
    issueCertification: async (params: {
        userId: string;
        companyId: string;
        policyId: string;
        finalScore: number;
    }): Promise<void> => {
        await axiosInstance.post(`/ojt/certification/${params.userId}`, {
            userId: params.userId,
            companyId: params.companyId,
            policyId: params.policyId,
            finalScore: Math.round(params.finalScore),
            issuedAt: ojtApi.toLocalDateTimeString(new Date()),
        });
    },

    /**
     * 특정 OJT 정책 조회
     * GET /ojt/policy/{policyId}
     */
    getCompanyOjtPolicyById: async (policyId: string): Promise<PolicyEntity> => {
        const response = await axiosInstance.get<ResponseDto<PolicyEntity>>(
            `/ojt/policy/${policyId}`
        );
        return response.data.data!;
    },
};
