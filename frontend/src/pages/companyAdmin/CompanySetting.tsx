import { useState, useEffect } from "react";
import { Settings } from "lucide-react";
import { toast } from "sonner";
import { PolicyRegisterModal } from "@/features/companySetting/PolicyRegisterModal";
import { CultureFitModal } from "@/features/companySetting/CultureFitModal";
import { policyApi, type PolicyEntity } from "@/features/companySetting/api/policyApi";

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

// PolicyEntity -> CompanyPolicy 변환 함수
const transformPolicy = (policy: PolicyEntity): CompanyPolicy => ({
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

export function CompanySetting() {
  const [policies, setPolicies] = useState<CompanyPolicy[]>([]);
  const [cultureFit, setCultureFit] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isCultureFitModalOpen, setIsCultureFitModalOpen] = useState(false);

  const [currentActivePolicy, setCurrentActivePolicy] = useState<CompanyPolicy | null>(null);
  const [previousPolicies, setPreviousPolicies] = useState<CompanyPolicy[]>([]);
  // 정책 목록 조회
  const fetchPolicies = async () => {
    try {
      setLoading(true);
      const response = await policyApi.getPolicies();
      const allTransformedPolicies = response.policies
        .map(transformPolicy)
        // 버전 기준 내림차순 정렬 (가장 높은 버전이 맨 앞)
        .sort((a, b) => {
          const versionA = parseFloat(a.version.replace('v', ''));
          const versionB = parseFloat(b.version.replace('v', ''));
          return versionB - versionA;
        });
      
      // 현재 활성 정책 찾기: active 플래그가 true인 정책 중 가장 최신 버전 (백엔드에서 active 상태가 동적으로 설정됨)
      let foundActivePolicy: CompanyPolicy | null = null;
      const otherPolicies: CompanyPolicy[] = [];

      allTransformedPolicies.forEach(policy => {
        if (policy.active) { // <- 백엔드에서 설정된 policy.active만 확인
          // 여러 활성 정책이 있다면 가장 최신 버전을 선택 (이미 정렬되어 있으므로 첫 번째가 최신)
          if (!foundActivePolicy) {
            foundActivePolicy = policy;
          }
        } else {
          otherPolicies.push(policy);
        }
      });

      setCurrentActivePolicy(foundActivePolicy);
      setPreviousPolicies(otherPolicies);
      setPolicies(allTransformedPolicies); // 모든 정책 목록도 저장 (필요시)

    } catch (error) {
      console.error("정책 목록 조회 실패:", error);
      toast.error("정책 목록을 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 컬쳐핏 조회
  const fetchCultureFit = async () => {
    try {
      const data = await policyApi.getCultureFit();
      setCultureFit(data);
    } catch (error) {
      console.error('컬쳐핏 조회 실패:', error);
    }
  };

  useEffect(() => {
    fetchPolicies();
    fetchCultureFit();
  }, []);

  // 정책 등록 핸들러
  const handlePolicySubmit = async (newPolicy: Omit<CompanyPolicy, "id" | "active">) => {
    try {
      await policyApi.registerPolicy({
        year: newPolicy.year,
        version: newPolicy.version,
        reqDecCount: newPolicy.requiredWordCount,
        reqSimulCount: newPolicy.requiredSimulationCount,
        minScore: newPolicy.minScore,
        effectiveFrom: newPolicy.startDate,
        effectiveTo: newPolicy.endDate,
      });
      toast.success("정책이 등록되었습니다.");
      // 목록 다시 조회
      await fetchPolicies();
    } catch (error) {
      console.error("정책 등록 실패:", error);
      toast.error("정책 등록에 실패했습니다.");
    }
  };

  const handleCultureFitSubmit = async (text: string) => {
    try {
      await policyApi.updateCultureFit(text);
      toast.success('컬쳐핏이 저장되었습니다.');
      await fetchCultureFit();
    } catch (error) {
      console.error('컬쳐핏 저장 실패:', error);
      toast.error('컬쳐핏 저장에 실패했습니다.');
    }
  };

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center p-6">
        <div className="text-gray-500">정책 정보를 불러오는 중...</div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-8">
      {/* 페이지 헤더 */}
      <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-p-blue-dark" />
            </div>
            <h1 className="font-nexon text-2xl font-bold text-p-black">설정</h1>
        </div>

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
          {currentActivePolicy ? (
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex justify-between"><span>연도 / 버전</span><span className="font-bold">{currentActivePolicy.year} {currentActivePolicy.version}</span></li>
              <li className="flex justify-between"><span>필수 단어 수</span><span className="font-bold">{currentActivePolicy.requiredWordCount}</span></li>
              <li className="flex justify-between"><span>필수 시뮬레이션 횟수</span><span className="font-bold">{currentActivePolicy.requiredSimulationCount}</span></li>
              <li className="flex justify-between"><span>최소 점수 기준</span><span className="font-bold">{currentActivePolicy.minScore}</span></li>
              <li className="flex justify-between"><span>시작일</span><span className="font-bold">{currentActivePolicy.startDate}</span></li>
              <li className="flex justify-between"><span>종료일</span><span className="font-bold">{currentActivePolicy.endDate}</span></li>
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">등록된 활성 정책이 없습니다.</p>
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
          {cultureFit ? (
            <p className="text-gray-700 text-sm whitespace-pre-wrap">{cultureFit}</p>
          ) : (
            <p className="text-gray-500 text-sm">등록된 컬쳐핏이 없습니다.</p>
          )}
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
          {previousPolicies.length > 0 ? (
            previousPolicies.map((policy) => (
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
            ))
          ) : (
            <p className="text-gray-500 text-sm py-4 text-center">이전 정책이 없습니다.</p>
          )}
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


