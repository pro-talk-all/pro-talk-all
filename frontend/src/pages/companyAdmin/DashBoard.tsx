import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EmployeeDetailModal } from './EmployeeDetailModal';
import { StatCard } from './dashboard/StatCard';
import { EmployeeRow } from './dashboard/EmployeeRow';
import { useDashboard } from './dashboard/useDashboard';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

export function DashBoard() {
  const {
    employees,
    paginatedEmployees,
    totalPages,
    currentPage,
    setCurrentPage,
    isLoading,
    error,
    isModalOpen,
    setIsModalOpen,
    selectedEmployee,
    handleEmployeeClick
  } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full">
        {/* 페이지 헤더 */}
        <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-p-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                </div>
                <h1 className="font-nexon text-2xl font-bold text-p-black">대시보드</h1>
            </div>

        {/* 통계 카드 그리드 */}
        {(() => {
          // 통계 계산
          const totalEmployees = employees.length;
          const calculatedMannerSum = employees.reduce((sum, e) => {
            // If employee is inactive (completedSimulations === 0), use 36 for aggregate.
            // Otherwise, use their calculated mannerScore (which is 0 or actual score).
            return sum + (e.completedSimulations === 0 ? 36 : e.mannerScore);
          }, 0);
          const avgMannerScore = totalEmployees > 0
            ? (calculatedMannerSum / totalEmployees).toFixed(1)
            : '0.0';
          const avgIntegratedCompletionRate = totalEmployees > 0
            ? (employees.reduce((sum, e) => sum + e.integratedCompletionRate, 0) / totalEmployees).toFixed(1)
            : '0.0';
          const totalAttempts = employees.reduce((sum, e) => sum + e.completedSimulations, 0);
          const participationRate = totalEmployees > 0
            ? Math.round((employees.filter((e) => e.completedSimulations > 0).length / totalEmployees) * 100)
            : 0;

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <StatCard title="기업 통합 매너온도" value={String(avgMannerScore)} unit="℃" fillPercent={Number(avgMannerScore)} />
              <StatCard title="통합 수료율" value={String(avgIntegratedCompletionRate)} unit="%" fillPercent={Number(avgIntegratedCompletionRate)} />
              <StatCard title="총 시도 횟수" value={String(totalAttempts)} fillPercent={totalAttempts > 0 ? 100 : 0} />
              <StatCard title="참여율" value={String(participationRate)} unit="%" fillPercent={participationRate} />
            </div>
          );
        })()}


        {/* 직원 대시보드 테이블 */}
        <section>
        <header className="mb-4">
          <h1 className="font-nexon text-2xl font-bold text-p-black">임직원 학습</h1>
        </header>

          {/* 테이블 헤더 (데스크탑만) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
            <div className="col-span-2">사원번호</div>
            <div className="col-span-2">이름</div>
            <div className="col-span-3">학습진도</div>
            <div className="col-span-1 text-center">이해력</div>
            <div className="col-span-1 text-center">정확도</div>
            <div className="col-span-1 text-center">공적 매너</div>
            <div className="col-span-1 text-center">표현력</div>
            <div className="col-span-1 text-center">명확도</div>
          </div>

          {/* 직원 목록 */}
          <div className="space-y-3">
            {paginatedEmployees.length > 0 ? (
              paginatedEmployees.map((employee) => (
                <EmployeeRow
                  key={employee.id}
                  employee={employee}
                  onClick={() => handleEmployeeClick(employee)}
                />
              ))
            ) : (
              <div className="text-center text-gray-500 py-8">
                등록된 직원이 없습니다.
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

      {/* 직원 상세 모달 */}
      {selectedEmployee && (
        <EmployeeDetailModal
          employee={selectedEmployee}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}

