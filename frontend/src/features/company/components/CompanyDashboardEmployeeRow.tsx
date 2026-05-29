import { CircularScore } from '@/shared/ui/circular-score';
import { formatOjtProgressPercent, getOjtProgressBarPercent } from '@/features/ojt';
import type { DashboardEmployeeData } from '../model/dashboard';

const DASHBOARD_SCORE_PROPS = {
  size: 40,
  radius: 16,
  trackClassName: 'text-blue-100',
  textClassName: 'text-xs font-bold text-text-light',
} as const;

interface CompanyDashboardEmployeeRowProps {
  employee: DashboardEmployeeData;
  onClick: () => void;
}

export function CompanyDashboardEmployeeRow({ employee, onClick }: CompanyDashboardEmployeeRowProps) {
  const progressBarPercent = getOjtProgressBarPercent(employee.ojtProgressPercentage);
  const progressPercentText = formatOjtProgressPercent(employee.ojtProgressPercentage);

  return (
    <div
      className="bg-p-white rounded-lg shadow-custom p-4 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg"
      onClick={onClick}
    >
      <div className="col-span-2 font-medium text-text-light">{employee.employeeId}</div>
      <div className="col-span-2 font-medium text-text-light">{employee.name}</div>

      <div className="col-span-3 flex items-center space-x-3">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-gray-500 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progressBarPercent}%` }}
          />
        </div>
        <span className="text-sm font-semibold min-w-[3ch] text-text-light">{progressPercentText}</span>
      </div>

      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.comprehension} {...DASHBOARD_SCORE_PROPS} />
      </div>
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.accuracy} {...DASHBOARD_SCORE_PROPS} />
      </div>
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.mannerScore} {...DASHBOARD_SCORE_PROPS} />
      </div>
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.expression} {...DASHBOARD_SCORE_PROPS} />
      </div>
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.clarity} {...DASHBOARD_SCORE_PROPS} />
      </div>
    </div>
  );
}
