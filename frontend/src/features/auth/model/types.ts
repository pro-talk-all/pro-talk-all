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
    role: 'SERVICEADMIN' | 'COMPANYADMIN' | 'USER';
    createdAt?: string;
}

export interface LoginResponse {
    code: string;
    message: string;
    data: {
        accessToken: string;
        role: UserInfo['role'];
    } | null;
}
