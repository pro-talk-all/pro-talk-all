import { BarChart3 } from 'lucide-react';
import {
  EmployeeConfirmationDialog,
  EmployeeManagementRow,
  useEmployeeManagement,
} from '@/features/company';
import { useAuthStore } from '@/features/auth';
import { PageHeader } from '@/shared/ui/page-header';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';
import { SearchInput } from '@/shared/ui/search-input';
import { PaginationControls } from '@/shared/ui/pagination-controls';
import { OjtCertificationModal } from '@/features/ojt';

export function EmployeeManagement() {
  const companyId = useAuthStore((state) => state.userInfo?.company?.companyId);
  const companyName = useAuthStore((state) => state.userInfo?.company?.companyName);
  const {
    searchTerm,
    handleSearchTermChange,
    paginatedEmployees,
    totalPages,
    currentPage,
    setCurrentPage,
    isLoading,
    error,
    deletingId,
    certifyingId,
    certificateData,
    isCertificateOpen,
    setIsCertificateOpen,
    pendingConfirmation,
    setPendingConfirmation,
    handleConfirmAction,
    requestDeleteEmployee,
    requestCertifyEmployee,
    isConfirmProcessing,
  } = useEmployeeManagement({ companyId, companyName });

  if (isLoading) {
    return <PageLoadingState />;
  }

  if (error) {
    return <PageErrorState message={error} />;
  }

  return (
    <div className="w-full">
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-start gap-4">
          <PageHeader title="임직원 관리" icon={<BarChart3 />} className="mb-4" />

          <SearchInput
            value={searchTerm}
            onValueChange={handleSearchTermChange}
            placeholder="이름 또는 사원번호 검색"
          />
        </div>

        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-gray-500">
          <div className="col-span-2">사원번호</div>
          <div className="col-span-2">이름</div>
          <div className="col-span-4 pl-4">진행률</div>
          <div className="col-span-2 text-center">수료 조건 충족</div>
          <div className="col-span-2" />
        </div>

        <div className="space-y-3">
          {paginatedEmployees.length > 0 ? (
            paginatedEmployees.map((employee) => (
              <EmployeeManagementRow
                key={employee.id}
                employee={employee}
                onDelete={requestDeleteEmployee}
                onCertify={requestCertifyEmployee}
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

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </section>

      <OjtCertificationModal
        isOpen={isCertificateOpen}
        data={certificateData}
        onClose={() => setIsCertificateOpen(false)}
      />
      <EmployeeConfirmationDialog
        confirmation={pendingConfirmation}
        isProcessing={isConfirmProcessing}
        onClose={() => setPendingConfirmation(null)}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
