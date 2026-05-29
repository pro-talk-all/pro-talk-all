import type { PolicyEntity } from '../types/policy.types';

export interface CompanyPolicy {
  id: string;
  year: number;
  version: string;
  requiredWordCount: number;
  requiredSimulationCount: number;
  minScore: number;
  startDate: string;
  endDate: string;
  active: boolean;
}

export type CompanyPolicyInput = Omit<CompanyPolicy, 'id' | 'active'>;

export interface OrganizedCompanyPolicies {
  currentActivePolicy: CompanyPolicy | null;
  previousPolicies: CompanyPolicy[];
}

export const mapPolicyEntityToCompanyPolicy = (policy: PolicyEntity): CompanyPolicy => ({
  id: policy.policyId,
  year: policy.year,
  version: policy.version,
  requiredWordCount: policy.reqDecCount,
  requiredSimulationCount: policy.reqSimulCount,
  minScore: policy.minScore,
  startDate: policy.effectiveFrom,
  endDate: policy.effectiveTo,
  active: policy.active,
});

const parsePolicyVersion = (version: string) => (
  parseFloat(version.replace('v', ''))
);

export const sortCompanyPoliciesByVersionDesc = (policies: CompanyPolicy[]) => (
  [...policies].sort((left, right) => parsePolicyVersion(right.version) - parsePolicyVersion(left.version))
);

export const organizeCompanyPolicies = (policies: PolicyEntity[]): OrganizedCompanyPolicies => {
  const allPolicies = sortCompanyPoliciesByVersionDesc(
    policies.map(mapPolicyEntityToCompanyPolicy)
  );
  const currentActivePolicy = allPolicies.find((policy) => policy.active) ?? null;
  const previousPolicies = allPolicies.filter((policy) => !policy.active);

  return {
    currentActivePolicy,
    previousPolicies,
  };
};
