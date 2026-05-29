import type { UserRole } from '@/shared/types/auth.types';

export interface CompanyInfo {
    companyId: string;
    companyName: string;
}

export interface RankInfo {
    rankId: string;
    rankName: string;
}

export interface UserInfo {
    userId: string;
    name: string;
    phoneNumber?: string;
    birth?: string;
    mannerTemp?: number;
    company?: CompanyInfo | null;
    rank?: RankInfo | null;
    role: UserRole;
    createdAt?: string;
}

export interface SignUpRequest {
    name: string;
    email: string;
    password: string;
    phoneNumber: string;
    birth: string;
    companyName?: string;
    rankName?: string;
}
