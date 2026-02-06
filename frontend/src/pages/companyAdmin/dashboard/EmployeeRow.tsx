import { CircularScore } from "./CircularScore";
import type { DashboardEmployeeData } from "./types";

interface EmployeeRowProps {
  employee: DashboardEmployeeData;
  onClick: () => void;
}

export function EmployeeRow({ employee, onClick }: EmployeeRowProps) {
  return (
    <div
      className="bg-p-white rounded-lg shadow-custom p-4 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg"
      onClick={onClick}
    >
      {/* 사원번호 */}
      <div className="col-span-2 font-medium text-text-light">{employee.employeeId}</div>

      {/* 이름 */}
      <div className="col-span-2 font-medium text-text-light">{employee.name}</div>

      {/* 학습진도 프로그레스 바 */}
      <div className="col-span-3 flex items-center space-x-3">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-gray-500 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${employee.ojtProgressPercentage}%` }}
          ></div>
        </div>
        <span className="text-sm font-semibold min-w-[3ch] text-text-light">{employee.ojtProgressPercentage.toFixed(1)}%</span>
      </div>

      {/* 이해력 */}
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.comprehension} />
      </div>

      {/* 정확도 */}
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.accuracy} />
      </div>

      {/* 공적 매너 */}
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.mannerScore} />
      </div>

      {/* 표현력 */}
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.expression} />
      </div>

      {/* 명확도 */}
      <div className="col-span-1 flex justify-center">
        <CircularScore score={employee.clarity} />
      </div>
    </div>
  );
}

