import { useEffect, useState } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { companyApi } from '@/features/company/api/companyApi';
import { ojtApi } from '@/features/ojt/api/ojtApi';
import { policyApi, type PolicyEntity } from '@/features/companySetting/api/policyApi';
import type { EmployeeSummaryDto } from '@/features/company/types/company.types';
import type { OjtProgressDto } from '@/features/ojt/api/ojtApi';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { OjtCertificationModal, type OjtCertificateData } from './OjtCertificationModal';

interface Employee {
  id: string;
  employeeId: string;
  name: string;
  rank: string | null;
  ojtProgressPercentage: number;
  isCompleted: boolean;
  meetsRequirement: boolean;
  policyId: string | null;
}

const mapEmployeeToData = (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  allPoliciesMap: Map<string, PolicyEntity>
): Employee => {
  const progress = progressMap.get(employee.userId);
  let ojtProgressPercentage = 0;

  if (progress?.policyId) {
    const policy = allPoliciesMap.get(progress.policyId);
    if (policy) {
      let sum = 0;
      let count = 0;

      const passDeckProgress = policy.reqDecCount > 0
        ? Math.min((progress.passDeckCount ?? 0) / policy.reqDecCount, 1) * 100
        : 100;
      sum += passDeckProgress;
      count += 1;

      const simulProgress = policy.reqSimulCount > 0
        ? Math.min((progress.simulCount ?? 0) / policy.reqSimulCount, 1) * 100
        : 100;
      sum += simulProgress;
      count += 1;

      const scoreProgress = policy.minScore > 0
        ? Math.min((progress.totalScore ?? 0) / policy.minScore, 1) * 100
        : 100;
      sum += scoreProgress;
      count += 1;

      ojtProgressPercentage = count > 0 ? sum / count : 100;
    }
  }

  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8),
    name: employee.name,
    rank: employee.rank,
    ojtProgressPercentage,
    isCompleted: progress?.completedAt != null,
    meetsRequirement: ojtProgressPercentage >= 100,
    policyId: progress?.policyId ?? null,
  };
};

interface EmployeeRowProps {
  employee: Employee;
  onDelete: (id: string) => void;
  onCertify: (employee: Employee) => void;
  isDeleting: boolean;
  isCertifying: boolean;
}

function EmployeeRow({ employee, onDelete, onCertify, isDeleting, isCertifying }: EmployeeRowProps) {
  return (
    <div className="bg-p-white rounded-lg shadow-custom p-4 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border border-transparent hover:border-primary/20 transition-all">
      <div className="col-span-2 font-medium text-text-light">{employee.employeeId}</div>
      <div className="col-span-2 font-medium text-text-light">{employee.name}</div>

      <div className="col-span-4 flex items-center space-x-3">
        <div className="w-32 h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gray-500 rounded-full transition-all duration-300"
            style={{ width: `${employee.ojtProgressPercentage}%` }}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          {employee.ojtProgressPercentage.toFixed(1)}%
        </span>
      </div>

      <div className="col-span-2 text-center font-medium text-text-light">
        {employee.meetsRequirement ? 'Y' : 'N'}
      </div>

      <div className="col-span-2 flex justify-end space-x-2">
        <button
          className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => onCertify(employee)}
          disabled={employee.isCompleted || isCertifying || !employee.policyId || !employee.meetsRequirement}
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

export function EmployeeManagement() {
  const userInfo = useAuthStore((state) => state.userInfo);

  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [certifyingId, setCertifyingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [certificateData, setCertificateData] = useState<OjtCertificateData | null>(null);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  const itemsPerPage = 7;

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

        const [employeeResponse, policyResponse, progressResponse] = await Promise.all([
          companyApi.getEmployees(companyId),
          policyApi.getPolicies().catch(() => ({ policies: [] })),
          ojtApi.getCompanyOjtProgressList().catch(() => ({ progressList: [] })),
        ]);

        const allPoliciesMap = new Map<string, PolicyEntity>();
        policyResponse.policies.forEach((p) => allPoliciesMap.set(p.policyId, p));

        const progressMap = new Map<string, OjtProgressDto>();
        progressResponse.progressList.forEach((p) => progressMap.set(p.userId, p));

        const mappedEmployees = employeeResponse.employees
          .map((emp) => mapEmployeeToData(emp, progressMap, allPoliciesMap))
          .sort((a, b) => b.ojtProgressPercentage - a.ojtProgressPercentage);

        setEmployees(mappedEmployees);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch employees:', err);
        setError('직원 목록을 불러오는 데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, [userInfo?.company?.companyId]);

  const filteredEmployees = employees.filter(
    (emp) => emp.name.includes(searchTerm) || emp.employeeId.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDeleteEmployee = async (userId: string) => {
    const companyId = userInfo?.company?.companyId;
    if (!companyId) return;

    if (!confirm('정말 이 직원을 삭제하시겠습니까?')) return;

    try {
      setDeletingId(userId);
      await companyApi.removeEmployee(companyId, userId);
      setEmployees((prev) => prev.filter((emp) => emp.id !== userId));
      toast.success('직원을 삭제했습니다.');
    } catch (err) {
      console.error('Failed to delete employee:', err);
      toast.error('직원 삭제에 실패했습니다.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCertifyEmployee = async (employee: Employee) => {
    const companyId = userInfo?.company?.companyId;
    const companyName = userInfo?.company?.companyName ?? '회사';
    if (!companyId || !employee.policyId) return;

    if (!confirm(`${employee.name}님에게 수료 인증서를 발급하시겠습니까?`)) return;

    try {
      setCertifyingId(employee.id);

      await ojtApi.issueCertification({
        userId: employee.id,
        companyId,
        policyId: employee.policyId,
        finalScore: employee.ojtProgressPercentage,
      });

      const certResponse = await ojtApi.getUserCertifications(employee.id);
      const latestCert = [...certResponse.certifications].sort(
        (a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime()
      )[0];

      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === employee.id ? { ...emp, isCompleted: true } : emp
        )
      );

      setCertificateData({
        employeeName: employee.name,
        companyName,
        issuedAt: latestCert?.issuedAt ?? new Date().toISOString(),
        certificationId: latestCert?.certificationId ?? '-',
        policyId: latestCert?.policyId ?? employee.policyId,
        finalScore: employee.ojtProgressPercentage,
      });
      setIsCertificateOpen(true);

      toast.success(`${employee.name}님 수료 인증서가 발급되었습니다.`);
    } catch (err) {
      console.error('Failed to certify employee:', err);
      toast.error('수료 처리에 실패했습니다.')
    } finally {
      setCertifyingId(null);
    }
  };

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
    <div className="w-full">
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-start gap-4">
          
          <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-p-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
              </div>
              <h1 className="font-nexon text-2xl font-bold text-p-black">임직원 관리</h1>
          </div>

          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="이름 또는 사원번호 검색"
              className="w-64 pl-4 pr-10 py-2 rounded-lg border-none bg-white shadow-custom text-sm focus:ring-2 focus:ring-primary placeholder-gray-400"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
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

        {totalPages > 1 && (
          <div className="mt-8 flex justify-center items-center space-x-2 text-sm text-gray-500">
            <button
              className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <span
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`cursor-pointer text-xs px-2 py-1 rounded transition-colors ${
                  page === currentPage ? 'font-bold text-text-light bg-gray-100' : 'hover:bg-gray-100'
                }`}
              >
                {page}
              </span>
            ))}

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

      <OjtCertificationModal
        isOpen={isCertificateOpen}
        data={certificateData}
        onClose={() => setIsCertificateOpen(false)}
      />
    </div>
  );
}



