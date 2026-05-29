import { Plus, Settings } from 'lucide-react';
import {
  CultureFitModal,
  PolicyRegisterModal,
  type CompanyPolicy,
  useCompanySetting,
} from '@/features/companySetting';
import { PageHeader } from '@/shared/ui/page-header';

const POLICY_TABLE_COLUMNS = [
  '연도 / 버전',
  '필수 단어 수',
  '필수 시뮬레이션 횟수',
  '최소 점수',
  '시작일',
  '종료일',
];

const getPolicyValues = (policy: CompanyPolicy) => [
  `${policy.year} ${policy.version}`,
  policy.requiredWordCount,
  policy.requiredSimulationCount,
  policy.minScore,
  policy.startDate,
  policy.endDate,
];

function AddSettingButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/80 transition"
      onClick={onClick}
    >
      <Plus className="h-5 w-5" />
    </button>
  );
}

function PolicyDetails({ policy }: { policy: CompanyPolicy | null }) {
  if (!policy) {
    return <p className="text-gray-500 text-sm">등록된 활성 정책이 없습니다.</p>;
  }

  return (
    <ul className="space-y-3 text-sm text-gray-700">
      {getPolicyValues(policy).map((value, index) => (
        <li key={POLICY_TABLE_COLUMNS[index]} className="flex justify-between">
          <span>{POLICY_TABLE_COLUMNS[index]}</span>
          <span className="font-bold">{value}</span>
        </li>
      ))}
    </ul>
  );
}

function PreviousPolicyList({ policies }: { policies: CompanyPolicy[] }) {
  if (policies.length === 0) {
    return <p className="text-gray-500 text-sm py-4 text-center">이전 정책이 없습니다.</p>;
  }

  return (
    <>
      {policies.map((policy) => (
        <div
          key={policy.id}
          className="grid grid-cols-6 gap-4 text-sm text-gray-700 bg-gray-100 rounded-xl p-4 items-center"
        >
          {getPolicyValues(policy).map((value, index) => (
            <span key={POLICY_TABLE_COLUMNS[index]}>{value}</span>
          ))}
        </div>
      ))}
    </>
  );
}

export function CompanySetting() {
  const {
    cultureFit,
    loading,
    isPolicyModalOpen,
    setIsPolicyModalOpen,
    isCultureFitModalOpen,
    setIsCultureFitModalOpen,
    currentActivePolicy,
    previousPolicies,
    handlePolicySubmit,
    handleCultureFitSubmit,
  } = useCompanySetting();

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center p-6">
        <div className="text-gray-500">정책 정보를 불러오는 중...</div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-8">
      <PageHeader title="설정" icon={<Settings />} />

      <div className="grid grid-cols-2 gap-8">
        <div className="bg-gray-50 rounded-2xl p-6 relative">
          <h2 className="text-xl font-bold mb-6">현재 정책</h2>
          <AddSettingButton label="정책 추가" onClick={() => setIsPolicyModalOpen(true)} />
          <PolicyDetails policy={currentActivePolicy} />
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 shadow-sm relative">
          <h2 className="text-xl font-bold mb-6">컬쳐핏</h2>
          <AddSettingButton label="컬쳐핏 추가" onClick={() => setIsCultureFitModalOpen(true)} />

          {cultureFit ? (
            <p className="text-gray-700 text-sm whitespace-pre-wrap">{cultureFit}</p>
          ) : (
            <p className="text-gray-500 text-sm">등록된 컬쳐핏이 없습니다.</p>
          )}
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-4">이전 정책</h2>

        <div className="grid grid-cols-6 gap-4 text-sm font-medium text-gray-700 border-b border-gray-300 pb-2 mb-2">
          {POLICY_TABLE_COLUMNS.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>

        <div className="max-h-[300px] overflow-y-auto space-y-2">
          <PreviousPolicyList policies={previousPolicies} />
        </div>
      </div>

      <PolicyRegisterModal
        isOpen={isPolicyModalOpen}
        onClose={() => setIsPolicyModalOpen(false)}
        onSubmit={handlePolicySubmit}
      />
      <CultureFitModal
        isOpen={isCultureFitModalOpen}
        onClose={() => setIsCultureFitModalOpen(false)}
        onSubmit={handleCultureFitSubmit}
      />
    </div>
  );
}
