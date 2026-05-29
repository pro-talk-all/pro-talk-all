import type { CompanyPolicyInput } from './policy';

export interface PolicyFormState {
  year: number;
  version: number;
  requiredWordCount: string;
  requiredSimulationCount: string;
  minScore: string;
  startDate: string;
  endDate: string;
}

export type PolicyFormField = keyof PolicyFormState;

export const INITIAL_POLICY_FORM: PolicyFormState = {
  year: 2026,
  version: 1.1,
  requiredWordCount: '50',
  requiredSimulationCount: '4',
  minScore: '70',
  startDate: '',
  endDate: '',
};

export const getPolicyFormFieldValue = (field: PolicyFormField, value: string) => (
  field === 'year' || field === 'version' ? Number(value) : value
);

export const toCompanyPolicyInput = (form: PolicyFormState): CompanyPolicyInput => ({
  year: form.year,
  version: `v${form.version}`,
  requiredWordCount: Number(form.requiredWordCount),
  requiredSimulationCount: Number(form.requiredSimulationCount),
  minScore: Number(form.minScore),
  startDate: form.startDate,
  endDate: form.endDate,
});
