import { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyApi } from '@/features/company/api/companyApi';
import type { EmployeeSummaryDto } from '@/features/company/types/company.types';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { toast } from 'sonner';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

// ============================================
// 타입 정의
// ============================================

/** 회원가입 승인 대기 직원 */
interface PendingEmployee {
  id: string;
  employeeId: string;
  name: string;
  joinDate: string;
}

/** 등록된 임직원 */
interface Employee {
  id: string;
  employeeId: string;
  name: string;
  rank: string | null;
  progress: number;
  isCompleted: boolean;
}

// API 응답을 프론트엔드 타입으로 변환
const mapEmployeeToData = (employee: EmployeeSummaryDto): Employee => {
  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8),
    name: employee.name,
    rank: employee.rank,
    progress: 0, // TODO: 백엔드에서 진행율 API 추가 시 연동
    isCompleted: false, // TODO: 백엔드에서 수료 상태 API 추가 시 연동
  };
};

// ============================================
// 회원가입 승인 대기 행 컴포넌트
// ============================================

interface PendingRowProps {
  employee: PendingEmployee;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function PendingRow({ employee, isSelected, onSelect }: PendingRowProps) {
  return (
    <div
      className={`grid grid-cols-3 py-3 px-4 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'
        }`}
      onClick={() => onSelect(employee.id)}
    >
      <div className="font-medium text-text-light">{employee.employeeId}</div>
      <div className="font-medium text-text-light">{employee.name}</div>
      <div className="text-gray-600">{employee.joinDate}</div>
    </div>
  );
}

// ============================================
// 임직원 목록 행 컴포넌트
// ============================================

interface EmployeeRowProps {
  employee: Employee;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

function EmployeeRow({ employee, onDelete, isDeleting }: EmployeeRowProps) {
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
            style={{ width: `${employee.progress}%` }}
          ></div>
        </div>
        <span className="text-sm font-medium text-gray-700">{employee.progress}%</span>
      </div>

      {/* 수료 요건 충족 */}
      <div className="col-span-2 text-center font-medium text-text-light">
        {employee.isCompleted ? 'Y' : 'N'}
      </div>

      {/* 액션 버튼 */}
      <div className="col-span-2 flex justify-end space-x-2">
        <button className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium rounded transition-colors">
          수료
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

  // 선택된 승인 대기 직원 ID
  const [selectedPendingId, setSelectedPendingId] = useState<string | null>(null);

  // 직원 데이터 상태
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [pendingEmployees] = useState<PendingEmployee[]>([]); // TODO: 승인 대기 API 연동
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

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
        const response = await companyApi.getEmployees(companyId);
        const mappedEmployees = response.employees.map(mapEmployeeToData);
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
    <div className="px-8 pb-12 max-w-7xl mx-auto w-full space-y-8">
      {/* ===== 회원가입 승인 관리 섹션 ===== */}
      <section>
        <h2 className="text-lg font-bold text-text-light mb-4">회원가입 승인 관리</h2>
        <div className="bg-card-light rounded-xl shadow-custom border border-gray-100 p-6 min-h-[320px] relative flex flex-col">
          {/* 테이블 헤더 */}
          <div className="grid grid-cols-3 text-sm font-medium text-gray-500 border-b border-gray-100 pb-3 mb-4">
            <div className="pl-4">사원번호</div>
            <div>이름</div>
            <div>가입일</div>
          </div>

          {/* 승인 대기 목록 또는 빈 상태 */}
          <div className="flex-1">
            {pendingEmployees.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {pendingEmployees.map((emp) => (
                  <PendingRow
                    key={emp.id}
                    employee={emp}
                    isSelected={selectedPendingId === emp.id}
                    onSelect={setSelectedPendingId}
                  />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                승인 대기 중인 직원이 없습니다.
              </div>
            )}
          </div>

          {/* 승인/거부 버튼 */}
          <div className="absolute bottom-6 right-6 flex space-x-2">
            <button
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded transition-colors disabled:opacity-50"
              disabled={!selectedPendingId}
            >
              승인
            </button>
            <button
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded transition-colors disabled:opacity-50"
              disabled={!selectedPendingId}
            >
              거부
            </button>
          </div>
        </div>
      </section>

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
                isDeleting={deletingId === employee.id}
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
