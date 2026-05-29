import { useRef } from 'react';
import { getCompanyNameMatchParts } from '@/features/company';
import { useClickOutside } from '@/shared/hooks/use-click-outside';
import { FieldLabel, TextInput } from './SignUpFormControls';
import type { SignUpFormState } from './SignUpFormTypes';

export function CorporateFields({ form }: { form: SignUpFormState }) {
  const companyDropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(
    companyDropdownRef,
    () => form.setIsCompanyDropdownOpen(false),
    form.isCompanyDropdownOpen
  );

  const renderCompanyName = (candidateName: string) => {
    const matchParts = getCompanyNameMatchParts(candidateName, form.companyName);
    if (!matchParts) return candidateName;

    return (
      <span>
        {matchParts.before}
        <span className="text-p-blue-primary font-bold">{matchParts.match}</span>
        {matchParts.after}
      </span>
    );
  };

  if (form.memberType !== 'corporate') return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        <FieldLabel htmlFor="company_name" label="기업명" error={form.errors.companyName} />
        <div className="relative" ref={companyDropdownRef}>
          <TextInput
            id="company_name"
            name="company_name"
            type="text"
            value={form.companyName}
            onChange={(event) => form.updateCompanyName(event.target.value)}
            onFocus={() => form.setIsCompanyDropdownOpen(true)}
            placeholder="기업명을 입력해 주세요"
            hasError={Boolean(form.errors.companyName)}
          />

          {form.isCompanyDropdownOpen && form.companyName.trim().length > 0 && (
            <div className="absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-56 overflow-y-auto">
              {form.isCompanyListLoading ? (
                <div className="px-4 py-3 text-sm text-gray-400">검색 중...</div>
              ) : form.filteredCompanies.length > 0 ? (
                form.filteredCompanies.map((company) => (
                  <button
                    key={company.companyId}
                    type="button"
                    onMouseDown={() => form.handleSelectCompany(company.companyName)}
                    className="w-full text-left px-4 py-2.5 hover:bg-blue-50 text-sm text-gray-700"
                  >
                    {renderCompanyName(company.companyName)}
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-400">검색 결과가 없습니다.</div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <FieldLabel htmlFor="rank_name" label="직급 (선택)" />
        <TextInput
          id="rank_name"
          name="rank_name"
          type="text"
          value={form.rankName}
          onChange={(event) => form.setRankName(event.target.value)}
          placeholder="직급을 입력해 주세요"
        />
      </div>
    </div>
  );
}
