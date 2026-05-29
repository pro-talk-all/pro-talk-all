import {
  formatOjtProgressPercent,
  getOjtProgressBarPercent,
} from '@/features/ojt';
import type { CompanyEmployeeManagementItem } from '../model/employeeManagement';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

interface EmployeeManagementRowProps {
  employee: CompanyEmployeeManagementItem;
  onDelete: (employee: CompanyEmployeeManagementItem) => void;
  onCertify: (employee: CompanyEmployeeManagementItem) => void;
  isDeleting: boolean;
  isCertifying: boolean;
}

export function EmployeeManagementRow({
  employee,
  onDelete,
  onCertify,
  isDeleting,
  isCertifying,
}: EmployeeManagementRowProps) {
  const progressBarPercent = getOjtProgressBarPercent(employee.ojtProgressPercentage);
  const progressPercentText = formatOjtProgressPercent(employee.ojtProgressPercentage);

  return (
    <div className="bg-p-white rounded-lg shadow-custom p-4 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border border-transparent hover:border-primary/20 transition-all">
      <div className="col-span-2 font-medium text-text-light">{employee.employeeId}</div>
      <div className="col-span-2 font-medium text-text-light">{employee.name}</div>

      <div className="col-span-4 flex items-center space-x-3">
        <div className="w-32 h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gray-500 rounded-full transition-all duration-300"
            style={{ width: `${progressBarPercent}%` }}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          {progressPercentText}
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
          onClick={() => onDelete(employee)}
          disabled={isDeleting}
        >
          {isDeleting ? <LoadingSpinner size="xs" /> : '삭제'}
        </button>
      </div>
    </div>
  );
}
