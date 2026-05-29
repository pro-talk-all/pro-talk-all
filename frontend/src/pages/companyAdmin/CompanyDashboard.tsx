import { Pencil } from 'lucide-react';
import {
  calculateDashboardSummaryStats,
  CompanyDashboardEmployeeRow,
  CompanyDashboardStatCard,
  EmployeeDetailModal,
  useCompanyDashboard,
} from '@/features/company';
import { useAuthStore } from '@/features/auth';
import { PageHeader } from '@/shared/ui/page-header';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';
import { PaginationControls } from '@/shared/ui/pagination-controls';

export function CompanyDashboard() {
  const companyId = useAuthStore((state) => state.userInfo?.company?.companyId);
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
  } = useCompanyDashboard({ companyId });
  const summaryStats = calculateDashboardSummaryStats(employees);

  if (isLoading) {
    return <PageLoadingState />;
  }

  if (error) {
    return <PageErrorState message={error} />;
  }

  return (
    <>
      <div className="w-full">
        <PageHeader title="대시보드" icon={<Pencil />} className="mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <CompanyDashboardStatCard
            title="기업 통합 매너온도"
            value={summaryStats.avgMannerScore}
            unit="℃"
            fillPercent={Number(summaryStats.avgMannerScore)}
          />
          <CompanyDashboardStatCard
            title="통합 수료율"
            value={summaryStats.avgIntegratedCompletionRate}
            unit="%"
            fillPercent={Number(summaryStats.avgIntegratedCompletionRate)}
          />
          <CompanyDashboardStatCard
            title="총 시도 횟수"
            value={String(summaryStats.totalAttempts)}
            fillPercent={summaryStats.totalAttempts > 0 ? 100 : 0}
          />
          <CompanyDashboardStatCard
            title="참여율"
            value={String(summaryStats.participationRate)}
            unit="%"
            fillPercent={summaryStats.participationRate}
          />
        </div>

        <section>
          <header className="mb-4">
            <h1 className="font-nexon text-2xl font-bold text-p-black">임직원 학습</h1>
          </header>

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

          <div className="space-y-3">
            {paginatedEmployees.length > 0 ? (
              paginatedEmployees.map((employee) => (
                <CompanyDashboardEmployeeRow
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

          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </section>
      </div>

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
