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

export interface CompanyOjtProgressListResponseDto {
  progressList: OjtProgressDto[];
}

export interface UserOjtProgressListResponseDto {
  progressList: OjtProgressDto[];
}

export interface OjtCertificationDto {
  certificationId: string;
  policyId?: string;
  finalScore?: number;
  issuedAt: string;
  companyName?: string;
}

export interface UserOjtCertificationResponseDto {
  certifications: OjtCertificationDto[];
}
