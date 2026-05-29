export type UserRole = 'SERVICEADMIN' | 'COMPANYADMIN' | 'USER';

export interface AuthTokenResponse {
    accessToken: string;
    role: UserRole;
}
