// ============================================
// 기업 관련 타입 정의
// ============================================

export type UserRole = 'USER' | 'COMPANYADMIN' | 'SERVICEADMIN';

// 직원 요약 정보 (목록용)
export interface EmployeeSummaryDto {
    userId: string;
    name: string;
    rank: string | null;
    role: UserRole;
}

// 직원 목록 응답
export interface EmployeeListResponseDto {
    employees: EmployeeSummaryDto[];
}

// 직원 상세 정보
export interface EmployeeDetailResponseDto {
    userId: string;
    email: string;
    name: string;
    phoneNumber: string;
    birth: string;
    mannerTemp: number;
    isApproved: boolean;
    companyName: string | null;
    rankName: string | null;
    role: UserRole;
}

// 직급 정보
export interface RankDto {
    rankId: string;
    rankName: string;
}

// 기업 상세 정보
export interface CompanyDetailResponseDto {
    companyName: string;
    cultureFit: string;
    ranks: RankDto[];
    employeeCount: number;
}

// 직원 추가 요청
export interface AddEmployeeRequestDto {
    email: string;
    name: string;
    phoneNumber?: string;
    rankId?: string;
}

// 기업 정보 DTO
export interface CompanyDto {
    companyId: string;
    companyName: string;
}

// 기업 목록 응답
export interface CompanyListResponseDto {
    companies: CompanyDto[];
}
