// CompanySetting.tsx
// 메인 콘텐츠 영역에서 Outlet으로 렌더링되는 설정 페이지

import { useState } from "react";

/* =====================
   타입 정의 (임시)
   ===================== */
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

/* =====================
   더미 데이터
   ===================== */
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

/* =====================
   CompanySetting Page
   ===================== */
export function CompanySetting() {
  const [policies] = useState<CompanyPolicy[]>(MOCK_POLICIES);
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isCultureFitModalOpen, setIsCultureFitModalOpen] = useState(false);

  const activePolicy = policies.find((p) => p.isActive);
  const previousPolicies = policies.filter((p) => !p.isActive);

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">설정</h1>

      {/* 상단 카드 영역 */}
      <div className="grid grid-cols-2 gap-8">
        {/* 현재 정책 */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6">
            {activePolicy?.year} {activePolicy?.version}
          </h2>

          {activePolicy && (
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex justify-between">
                <span>필수 단어 수</span>
                <span className="font-bold">{activePolicy.requiredWordCount}</span>
              </li>
              <li className="flex justify-between">
                <span>필수 시뮬레이션 횟수</span>
                <span className="font-bold">{activePolicy.requiredSimulationCount}</span>
              </li>
              <li className="flex justify-between">
                <span>최소 점수 기준</span>
                <span className="font-bold">{activePolicy.minScore}</span>
              </li>
              <li className="flex justify-between">
                <span>시작일</span>
                <span className="font-bold">{activePolicy.startDate}</span>
              </li>
              <li className="flex justify-between">
                <span>종료일</span>
                <span className="font-bold">{activePolicy.endDate}</span>
              </li>
            </ul>
          )}
        </div>

        {/* 이전 정책 */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">이전 정책</h2>
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {previousPolicies.map((policy) => (
              <div
                key={policy.id}
                className="flex justify-between items-center px-4 py-3 bg-gray-100 rounded-xl"
              >
                <span className="font-semibold">
                  {policy.year} {policy.version}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 하단 액션 카드 */}
      <div className="grid grid-cols-2 gap-8">
        <button
          onClick={() => setIsPolicyModalOpen(true)}
          className="h-[120px] rounded-2xl bg-gray-50 font-bold text-gray-800 hover:bg-gray-100 transition"
        >
          새로운 정책 등록
        </button>
        <button
          onClick={() => setIsCultureFitModalOpen(true)}
          className="h-[120px] rounded-2xl bg-gray-50 font-bold text-gray-800 hover:bg-gray-100 transition"
        >
          기업 컬쳐핏 등록
        </button>
      </div>

      {isPolicyModalOpen && (
        <BasicModal title="새로운 정책 등록" onClose={() => setIsPolicyModalOpen(false)} />
      )}
      {isCultureFitModalOpen && (
        <BasicModal title="컬쳐핏 등록" onClose={() => setIsCultureFitModalOpen(false)} />
      )}
    </div>
  );
}

/* =====================
   공통 모달 (임시)
   ===================== */
interface BasicModalProps {
  title: string;
  onClose: () => void;
}

function BasicModal({ title, onClose }: BasicModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[420px] bg-white rounded-2xl p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-lg">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">✕</button>
        </div>

        <div className="h-[120px] bg-gray-200 rounded-xl mb-6" />

        <button
          onClick={onClose}
          className="mx-auto block px-8 py-2 rounded-full bg-gray-200 font-semibold text-gray-600"
        >
          완료
        </button>
      </div>
    </div>
  );
}
