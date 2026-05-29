import type { UserRole } from '@/shared/types/auth.types';
export type { UserRole };

export interface EmployeeSummaryDto {
    userId: string;
    name: string;
    rank: string | null;
    role: UserRole;
}

export interface EmployeeListResponseDto {
    employees: EmployeeSummaryDto[];
}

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

export interface RankDto {
    rankId: string;
    rankName: string;
}

export interface CompanyDetailResponseDto {
    companyName: string;
    cultureFit: string;
    ranks: RankDto[];
    employeeCount: number;
}

export interface AddEmployeeRequestDto {
    email: string;
    name: string;
    phoneNumber?: string;
    rankId?: string;
}

export interface CompanyDto {
    companyId: string;
    companyName: string;
}

export interface CompanyListResponseDto {
    companies: CompanyDto[];
}
