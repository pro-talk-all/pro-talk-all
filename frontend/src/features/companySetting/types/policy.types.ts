export interface PolicyRegisterRequestDto {
  year: number;
  version: string;
  reqDecCount: number;
  reqSimulCount: number;
  minScore: number;
  effectiveFrom: string;
  effectiveTo: string;
}

export interface PolicyEntity {
  policyId: string;
  year: number;
  version: string;
  reqDecCount: number;
  reqSimulCount: number;
  minScore: number;
  effectiveFrom: string;
  effectiveTo: string;
  active: boolean;
  companyId: string;
}

export interface PolicyListResponseDto {
  companyId: string;
  policies: PolicyEntity[];
}
