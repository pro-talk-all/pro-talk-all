import { useState } from "react";
import { PolicyRegisterModal } from "@/features/companySetting/PolicyRegisterModal";
import { CultureFitModal } from "@/features/companySetting/CultureFitModal";

export interface CompanyPolicy {
  id: number;
  year: number;
  version: string;
  requiredWordCount: number;
  requiredSimulationCount: number;
  minScore: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}
// 더미데이터
const MOCK_POLICIES: CompanyPolicy[] = [
  {
    id: 1,
    year: 2026,
    version: "v1.1",
    requiredWordCount: 100,
    requiredSimulationCount: 10,
    minScore: 90,
    startDate: "2026-01-01",
    endDate: "2026-06-30",
    isActive: true,
  },
  {
    id: 2,
    year: 2025,
    version: "v10.1",
    requiredWordCount: 80,
    requiredSimulationCount: 8,
    minScore: 85,
    startDate: "2025-01-01",
    endDate: "2025-06-30",
    isActive: false,
  },
  {
    id: 3,
    year: 2025,
    version: "v9.1",
    requiredWordCount: 70,
    requiredSimulationCount: 7,
    minScore: 80,
    startDate: "2025-07-01",
    endDate: "2025-12-31",
    isActive: false,
  },
];

export function CompanySetting() {
  const [policies] = useState<CompanyPolicy[]>(MOCK_POLICIES);
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isCultureFitModalOpen, setIsCultureFitModalOpen] = useState(false);

  const activePolicy = policies.find((p) => p.isActive);
  const previousPolicies = policies.filter((p) => !p.isActive);

  const handlePolicySubmit = (newPolicy: Omit<CompanyPolicy, "id" | "isActive">) => {
    const nextId = Math.max(...policies.map(p => p.id)) + 1;
    setPolicies(prev => [
      ...prev.map(p => ({ ...p, isActive: false })), // 기존 활성화 정책 비활성화
      { id: nextId, isActive: true, ...newPolicy }
    ]);
  };

  const handleCultureFitSubmit = (text: string) => {
    console.log("컬쳐핏 등록 내용:", text);
    // API호출 해야함
  };

  return (
    <div className="w-full flex flex-col gap-8 p-6">
      <h1 className="text-2xl font-bold text-gray-900">설정</h1>

      {/* 상단 카드 영역 */}
      <div className="grid grid-cols-2 gap-8">
        {/* 현재 정책 */}
        <div className="bg-gray-50 rounded-2xl p-6 relative">
          {/* 좌상단 타이틀 */}
          <h2 className="text-xl font-bold mb-6">현재 정책</h2>
          {/* 우상단 + 버튼 */}
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/80 transition"
            onClick={() => setIsPolicyModalOpen(true)}
          >
            +
          </button>

          {/* 정책 세부 정보 */}
          {activePolicy && (
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex justify-between"><span>연도 / 버전</span><span className="font-bold">{activePolicy.year} {activePolicy.version}</span></li>
              <li className="flex justify-between"><span>필수 단어 수</span><span className="font-bold">{activePolicy.requiredWordCount}</span></li>
              <li className="flex justify-between"><span>필수 시뮬레이션 횟수</span><span className="font-bold">{activePolicy.requiredSimulationCount}</span></li>
              <li className="flex justify-between"><span>최소 점수 기준</span><span className="font-bold">{activePolicy.minScore}</span></li>
              <li className="flex justify-between"><span>시작일</span><span className="font-bold">{activePolicy.startDate}</span></li>
              <li className="flex justify-between"><span>종료일</span><span className="font-bold">{activePolicy.endDate}</span></li>
            </ul>
          )}
        </div>

        {/* 컬쳐핏 */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-sm relative">
          <h2 className="text-xl font-bold mb-6">컬쳐핏</h2>
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/80 transition"
            onClick={() => setIsCultureFitModalOpen(true)}
          >
            +
          </button>

          {/* 컬쳐핏 내용 */}
          <p className="text-gray-700 text-sm">
            기업 컬쳐핏 관련 정보가 여기에 표시됩니다.
          </p>
        </div>
      </div>

      {/* 이전 정책 (w-full, 스크롤) */}
      <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-4">이전 정책</h2>

        {/* 테이블 헤더 */}
        <div className="grid grid-cols-6 gap-4 text-sm font-medium text-gray-700 border-b border-gray-300 pb-2 mb-2">
          <span>연도 / 버전</span>
          <span>필수 단어 수</span>
          <span>필수 시뮬레이션 횟수</span>
          <span>최소 점수</span>
          <span>시작일</span>
          <span>종료일</span>
        </div>

        {/* 정책 리스트 */}
        <div className="max-h-[300px] overflow-y-auto space-y-2">
          {previousPolicies.map((policy) => (
            <div
              key={policy.id}
              className="grid grid-cols-6 gap-4 text-sm text-gray-700 bg-gray-100 rounded-xl p-4 items-center"
            >
              <span>{policy.year} {policy.version}</span>
              <span>{policy.requiredWordCount}</span>
              <span>{policy.requiredSimulationCount}</span>
              <span>{policy.minScore}</span>
              <span>{policy.startDate}</span>
              <span>{policy.endDate}</span>
            </div>
          ))}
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
