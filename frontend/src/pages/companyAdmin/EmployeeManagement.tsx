import { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyApi } from '@/features/company/api/companyApi';
import { ojtApi } from '@/features/ojt/api/ojtApi';
import type { EmployeeSummaryDto } from '@/features/company/types/company.types';
import type { OjtProgressDto } from '@/features/ojt/api/ojtApi';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { toast } from 'sonner';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { policyApi } from '@/features/companySetting/api/policyApi';
import type { PolicyEntity } from '@/features/companySetting/api/policyApi';

// ============================================
// 타입 정의
// ============================================

/** 등록된 임직원 */
interface Employee {
  id: string;
  employeeId: string;
  name: string;
  rank: string | null;
  ojtProgressPercentage: number; // 정책 기반 계산된 진행율
  isCompleted: boolean;
  isOjtActive: boolean; // OJT 활성화 여부 (과거 isActive 필드 대체)
  policyId: string | null;
}

// API 응답을 프론트엔드 타입으로 변환
const mapEmployeeToData = async ( // make it async
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  activePolicies: PolicyEntity[] // Pass active policies
): Promise<Employee> => { // Return a Promise
  const progress = progressMap.get(employee.userId);
  let ojtProgressPercentage = 0;
  let isOjtActive = false;
  let policyForCalculation: PolicyEntity | undefined;

  if (progress) {
    // 1. Try to find the policy in the currently active and effective policies
    policyForCalculation = activePolicies.find(
      (policy) => policy.policyId === progress.policyId
    );

    // 2. If not found among active policies, try to fetch it by ID (historical policy)
    if (!policyForCalculation) {
      try {
        policyForCalculation = await ojtApi.getCompanyOjtPolicyById(progress.policyId);
      } catch (err) {
        console.warn(`Failed to fetch policy for ${employee.name} (ID: ${employee.userId}) with policyId: ${progress.policyId}:`, err);
      }
    }

    // 3. Perform calculation if a policyForCalculation is found
    if (policyForCalculation) {
      let policyOjtProgress = 0;
      let componentsCount = 0;
      let passDeckProgress = 0;
      let simulProgress = 0;
      let scoreProgress = 0;

      // Calculate passDeck progress
      if (policyForCalculation.reqDecCount > 0) {
        passDeckProgress = Math.min((progress.passDeckCount ?? 0) / policyForCalculation.reqDecCount, 1) * 100;
        componentsCount++;
      } else {
        passDeckProgress = 100;
      }

      // Calculate simulation progress
      if (policyForCalculation.reqSimulCount > 0) {
        simulProgress = Math.min((progress.simulCount ?? 0) / policyForCalculation.reqSimulCount, 1) * 100;
        componentsCount++;
      } else {
        simulProgress = 100;
      }

      // Calculate score progress
      if (policyForCalculation.minScore > 0) {
        scoreProgress = Math.min((progress.totalScore ?? 0) / policyForCalculation.minScore, 1) * 100;
        componentsCount++;
      } else {
        scoreProgress = 100;
      }

      if (componentsCount > 0) {
        policyOjtProgress = (passDeckProgress + simulProgress + scoreProgress) / componentsCount;
      } else {
        policyOjtProgress = 100;
      }
      ojtProgressPercentage = policyOjtProgress;

      // Determine if OJT is active based on policy and progress
      isOjtActive = progress.isActive && policyForCalculation.active &&
                    new Date(policyForCalculation.effectiveFrom) <= new Date() &&
                    new Date(policyForCalculation.effectiveTo) >= new Date();

    } else {
      console.warn(`No policy found for progress.policyId: ${progress.policyId} for employee ${employee.name}. OJT progress will be 0%.`);
    }
  } else {
    console.warn(`No OJT progress data found for employee ${employee.name}. OJT progress will be 0%.`);
  }

  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8),
    name: employee.name,
    rank: employee.rank,
    ojtProgressPercentage: ojtProgressPercentage,
    isCompleted: progress?.completedAt != null,
    isOjtActive: isOjtActive, // Use the newly calculated isOjtActive
    policyId: progress?.policyId ?? null,
  };
};



// ============================================
// 임직원 목록 행 컴포넌트
// ============================================

interface EmployeeRowProps {
  employee: Employee;
  onDelete: (id: string) => void;
  onCertify: (employee: Employee) => void;
  isDeleting: boolean;
  isCertifying: boolean;
}

function EmployeeRow({ employee, onDelete, onCertify, isDeleting, isCertifying }: EmployeeRowProps) {
  return (
    <div className="bg-card-light rounded-lg shadow-custom p-4 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border border-transparent hover:border-primary/20 transition-all">
      {/* 사원번호 */}
      <div className="col-span-2 font-medium text-text-light">{employee.employeeId}</div>

      {/* 이름 */}
      <div className="col-span-2 font-medium text-text-light">{employee.name}</div>

      {/* 진행율 프로그레스 바 */}
      <div className="col-span-4 flex items-center space-x-3">
        <div className="w-32 h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gray-500 rounded-full transition-all duration-300"
            style={{ width: `${employee.ojtProgressPercentage}%` }}
          ></div>
        </div>
        <span className="text-sm font-medium text-gray-700">{employee.ojtProgressPercentage.toFixed(1)}%</span>
      </div>

      {/* 수료 요건 충족 */}
      <div className="col-span-2 text-center font-medium text-text-light">
        {employee.isOjtActive ? 'Y' : 'N'}
      </div>

      {/* 액션 버튼 */}
      <div className="col-span-2 flex justify-end space-x-2">
        <button
          className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => onCertify(employee)}
          disabled={employee.isCompleted || isCertifying || !employee.policyId || !employee.isOjtActive}
          title={
            employee.isCompleted ? '이미 수료됨'
              : !employee.policyId ? '정책이 없습니다'
                : !employee.isOjtActive ? '수료 요건 미충족'
                  : '수료 처리'
          }
        >
          {isCertifying ? <LoadingSpinner size="xs" /> : employee.isCompleted ? '수료됨' : '수료'}
        </button>
        <button
          className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium rounded transition-colors disabled:opacity-50"
          onClick={() => onDelete(employee.id)}
          disabled={isDeleting}
        >
          {isDeleting ? <LoadingSpinner size="xs" /> : '삭제'}
        </button>
      </div>
    </div>
  );
}

// ============================================
// 메인 컴포넌트
// ============================================

export function EmployeeManagement() {
  // Auth Store
  const userInfo = useAuthStore((state) => state.userInfo);

  // 검색어 상태
  const [searchTerm, setSearchTerm] = useState('');

  // 직원 데이터 상태
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [certifyingId, setCertifyingId] = useState<string | null>(null);

  // 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 직원 목록 조회
  useEffect(() => {
    const fetchEmployees = async () => {
      const companyId = userInfo?.company?.companyId;
      if (!companyId) {
        setIsLoading(false);
        setError('기업 정보를 찾을 수 없습니다.');
        return;
      }

      try {
        setIsLoading(true);

        // 1. 직원 목록 조회
        const response = await companyApi.getEmployees(companyId);

        // 2. OJT 정책 목록 조회 및 활성 정책 필터링
        let activePolicies: PolicyEntity[] = [];
        try {
          const policyListResponse = await policyApi.getPolicies();
          const today = new Date();
          activePolicies = policyListResponse.policies.filter((policy) => {
            const effectiveFrom = new Date(policy.effectiveFrom);
            const effectiveTo = new Date(policy.effectiveTo);
            effectiveFrom.setHours(0, 0, 0, 0);
            effectiveTo.setHours(23, 59, 59, 999);
            today.setHours(0, 0, 0, 0); // Ensure today is also normalized

            const active = policy.active;
            const isEffectiveFrom = effectiveFrom <= today;
            const isEffectiveTo = effectiveTo >= today;


            return (
              active &&
              isEffectiveFrom &&
              isEffectiveTo
            );
          });
        } catch (err) {
          console.warn('Failed to fetch policies:', err);
        }

        // 3. OJT 진행상황 조회
        let progressMap = new Map<string, OjtProgressDto>();
        try {
          const progressResponse = await ojtApi.getCompanyOjtProgressList();
          progressResponse.progressList.forEach((p) => {
            progressMap.set(p.userId, p);
          });
        } catch (err) {
          console.warn('Failed to fetch OJT progress:', err);
        }

        // 4. 데이터 매핑
        const mappedEmployees = await Promise.all(
          response.employees.map(async (emp) =>
            mapEmployeeToData(emp, progressMap, activePolicies)
          )
        );
        // Sort employees by ojtProgressPercentage in descending order
        mappedEmployees.sort((a, b) => b.ojtProgressPercentage - a.ojtProgressPercentage);
        setEmployees(mappedEmployees);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch employees:', err);
        setError('직원 목록을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, [userInfo?.company?.companyId]);


  // 검색 필터링된 직원 목록
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.includes(searchTerm) || emp.employeeId.includes(searchTerm)
  );

  // 페이지네이션
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 직원 삭제 핸들러
  const handleDeleteEmployee = async (userId: string) => {
    const companyId = userInfo?.company?.companyId;
    if (!companyId) return;

    if (!confirm('정말 이 직원을 삭제하시겠습니까?')) return;

    try {
      setDeletingId(userId);
      await companyApi.removeEmployee(companyId, userId);
      setEmployees((prev) => prev.filter((emp) => emp.id !== userId));
      toast.success('직원이 삭제되었습니다.');
    } catch (err) {
      console.error('Failed to delete employee:', err);
      toast.error('직원 삭제에 실패했습니다.');
    } finally {
      setDeletingId(null);
    }
  };

  // 수료 핸들러
  const handleCertifyEmployee = async (employee: Employee) => {
    const companyId = userInfo?.company?.companyId;
    if (!companyId || !employee.policyId) return;

    if (!confirm(`${employee.name}님을 수료 처리하시겠습니까?`)) return;

    try {
      setCertifyingId(employee.id);
      await ojtApi.issueCertification({
        userId: employee.id,
        companyId: companyId,
        policyId: employee.policyId,
        finalScore: employee.ojtProgressPercentage,
      });
      // 수료 완료 후 상태 업데이트
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === employee.id ? { ...emp, isCompleted: true } : emp
        )
      );
      toast.success(`${employee.name}님이 수료 처리되었습니다.`);
    } catch (err) {
      console.error('Failed to certify employee:', err);
      toast.error('수료 처리에 실패했습니다.');
    } finally {
      setCertifyingId(null);
    }
  };

  // 로딩 상태
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex items-center justify-center h-full">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="px-8 pb-12 max-w-7xl mx-auto w-full">
      {/* ===== 임직원 목록 섹션 ===== */}
      <section>
        {/* 섹션 헤더 + 검색 */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
          <h2 className="text-lg font-bold text-text-light">
            임직원 목록 ({employees.length}명)
          </h2>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="이름 또는 사원번호 검색"
              className="w-64 pl-4 pr-10 py-2 rounded-full border-none bg-white shadow-custom text-sm focus:ring-2 focus:ring-primary placeholder-gray-400"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 테이블 헤더 (데스크탑만) */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-gray-500">
          <div className="col-span-2">사원번호</div>
          <div className="col-span-2">이름</div>
          <div className="col-span-4 pl-4">진행율</div>
          <div className="col-span-2 text-center">수료 요건 충족</div>
          <div className="col-span-2"></div>
        </div>

        {/* 직원 목록 */}
        <div className="space-y-3">
          {paginatedEmployees.length > 0 ? (
            paginatedEmployees.map((employee) => (
              <EmployeeRow
                key={employee.id}
                employee={employee}
                onDelete={handleDeleteEmployee}
                onCertify={handleCertifyEmployee}
                isDeleting={deletingId === employee.id}
                isCertifying={certifyingId === employee.id}
              />
            ))
          ) : (
            <div className="text-center text-gray-500 py-8">
              {searchTerm ? '검색 결과가 없습니다.' : '등록된 직원이 없습니다.'}
            </div>
          )}
        </div>

        {/* 페이지네이션 */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center items-center space-x-2 text-sm text-gray-500">
            {/* 이전 페이지 버튼 */}
            <button
              className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* 페이지 번호들 */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <span
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`cursor-pointer text-xs px-2 py-1 rounded transition-colors ${page === currentPage
                  ? 'font-bold text-text-light bg-gray-100'
                  : 'hover:bg-gray-100'
                  }`}
              >
                {page}
              </span>
            ))}

            {/* 다음 페이지 버튼 */}
            <button
              className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
