import { useState, type FormEvent } from 'react';
import type { CompanyPolicyInput } from '../model/policy';
import {
  INITIAL_POLICY_FORM,
  getPolicyFormFieldValue,
  toCompanyPolicyInput,
  type PolicyFormField,
} from '../model/policyRegisterForm';
import { PolicyField } from './PolicyField';

interface PolicyRegisterFormProps {
  onSubmit: (policy: CompanyPolicyInput) => void;
  onSubmitted: () => void;
}

export function PolicyRegisterForm({ onSubmit, onSubmitted }: PolicyRegisterFormProps) {
  const [form, setForm] = useState(INITIAL_POLICY_FORM);

  const updateForm = (field: PolicyFormField, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: getPolicyFormFieldValue(field, value),
    }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit(toCompanyPolicyInput(form));
    onSubmitted();
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <PolicyField
          id="year"
          label="연도"
          min="2020"
          max="2100"
          placeholder="2026"
          value={form.year}
          onChange={(value) => updateForm('year', value)}
        />
        <PolicyField
          id="version"
          label="버전"
          min="0.1"
          step="0.1"
          placeholder="1.0"
          prefix="v"
          value={form.version}
          onChange={(value) => updateForm('version', value)}
        />
      </div>

      <PolicyField
        id="word_count"
        label="필수 단어 수"
        placeholder="0"
        value={form.requiredWordCount}
        onChange={(value) => updateForm('requiredWordCount', value)}
      />

      <PolicyField
        id="sim_count"
        label="필수 시뮬레이션 횟수"
        placeholder="0"
        value={form.requiredSimulationCount}
        onChange={(value) => updateForm('requiredSimulationCount', value)}
      />

      <PolicyField
        id="min_score"
        label="최소 점수 기준"
        placeholder="0"
        value={form.minScore}
        onChange={(value) => updateForm('minScore', value)}
      />

      <div className="grid grid-cols-2 gap-4">
        <PolicyField
          id="start_date"
          label="시작일"
          type="date"
          value={form.startDate}
          onChange={(value) => updateForm('startDate', value)}
          variant="date"
        />
        <PolicyField
          id="end_date"
          label="종료일"
          type="date"
          value={form.endDate}
          onChange={(value) => updateForm('endDate', value)}
          variant="date"
        />
      </div>

      <div className="pt-4">
        <button
          type="submit"
          className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
        >
          등록
        </button>
      </div>
    </form>
  );
}
