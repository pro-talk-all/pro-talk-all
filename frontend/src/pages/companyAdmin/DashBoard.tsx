import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EmployeeDetailModal } from './EmployeeDetailModal';
import type { EmployeeDetailData } from './EmployeeDetailModal';

// ============================================
// 타입 정의
// ============================================
interface EmployeeData {
  employeeId: string;
  name: string;
  progress: number;
  comprehension: number;
  accuracy: number;
  mannerScore: number;
  expression: number;
  clarity: number;
  learnedWords: number;
  completedSimulations: number;
}

// ============================================
// 더미 데이터
// ============================================
const mockEmployees: EmployeeData[] = [
  { employeeId: '123456', name: '김싸피', progress: 78, comprehension: 92, accuracy: 92, mannerScore: 92, expression: 92, clarity: 92, learnedWords: 11, completedSimulations: 3 },
  { employeeId: '123457', name: '이싸피', progress: 85, comprehension: 88, accuracy: 90, mannerScore: 85, expression: 87, clarity: 91, learnedWords: 15, completedSimulations: 5 },
  { employeeId: '123458', name: '박싸피', progress: 65, comprehension: 78, accuracy: 82, mannerScore: 80, expression: 75, clarity: 79, learnedWords: 8, completedSimulations: 2 },
  { employeeId: '123459', name: '최싸피', progress: 92, comprehension: 95, accuracy: 94, mannerScore: 93, expression: 96, clarity: 94, learnedWords: 20, completedSimulations: 7 },
  { employeeId: '123460', name: '정싸피', progress: 70, comprehension: 72, accuracy: 75, mannerScore: 70, expression: 68, clarity: 73, learnedWords: 6, completedSimulations: 1 },
];

// ============================================
// 원형 점수 표시 컴포넌트
// ============================================
interface CircularScoreProps {
  score: number;
}

function CircularScore({ score }: CircularScoreProps) {
  // SVG 원형 프로그레스를 위한 계산
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-10 h-10">
      <svg className="w-full h-full transform -rotate-90">
        {/* 배경 원 */}
        <circle
          className="text-blue-100"
          cx="20"
          cy="20"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="3"
        />
        {/* 프로그레스 원 */}
        <circle
          className="text-primary"
          cx="20"
          cy="20"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-text-light">
        {score}
      </span>
    </div>
  );
}

// ============================================
// 통계 카드 컴포넌트
// ============================================
interface StatCardProps {
  title: string;
  value: string;
  unit?: string;
}

function StatCard({ title, value, unit }: StatCardProps) {
  return (
    <div className="bg-card-light rounded-xl p-6 shadow-custom flex flex-col justify-between h-44 relative overflow-hidden transition-colors duration-200">
      <div className="z-10">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      </div>
      <div className="self-end z-10 mt-auto">
        <span className="text-5xl font-bold tracking-tight text-text-light">
          {value}
          {unit && <span className="text-3xl ml-1">{unit}</span>}
        </span>
      </div>
      {/* 배경 데코레이션 */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary opacity-5 rounded-full blur-2xl"></div>
    </div>
  );
}

// ============================================
// 직원 행 컴포넌트
// ============================================
interface EmployeeRowProps {
  employee: EmployeeData;
  onClick: () => void;
}

function EmployeeRow({ employee, onClick }: EmployeeRowProps) {
  return (
    <div
      className="bg-card-light rounded-lg shadow-custom p-4 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors duration-200 cursor-pointer hover:shadow-md"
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
            style={{ width: `${employee.progress}%` }}
          ></div>
        </div>
        <span className="text-sm font-semibold min-w-[3ch] text-text-light">{employee.progress}%</span>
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

// ============================================
// 대시보드 메인 컴포넌트
// ============================================
export function DashBoard() {
  // 모달 상태
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDetailData | null>(null);

  // 페이지네이션 상태
  const currentPage = 3;
  const totalPages = 5;

  // 직원 행 클릭 핸들러
  const handleEmployeeClick = (employee: EmployeeData) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="w-full max-w-7xl mx-auto p-6 md:p-8">
        {/* 페이지 헤더 */}
        <header className="mb-8">
          <h1 className="text-xl font-bold text-text-light">대시보드</h1>
        </header>

        {/* 통계 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <StatCard title="기업 통합 매너온도" value="40.0" unit="℃" />
          <StatCard title="통합 수료율" value="88" unit="%" />
          <StatCard title="총 시도 횟수" value="1,000" />
          <StatCard title="참여율" value="88" unit="%" />
        </div>

        {/* 직원 대시보드 테이블 */}
        <section>
          <div className="mb-6">
            <h2 className="text-lg font-bold text-text-light">대시보드</h2>
          </div>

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
            {mockEmployees.map((employee) => (
              <EmployeeRow
                key={employee.employeeId}
                employee={employee}
                onClick={() => handleEmployeeClick(employee)}
              />
            ))}
          </div>

          {/* 페이지네이션 */}
          <div className="mt-8 flex justify-center items-center space-x-2 text-sm text-gray-500">
            {/* 이전 페이지 버튼 */}
            <button className="p-1 hover:bg-gray-200 rounded-full transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* 페이지 번호들 */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <span
                key={page}
                className={`cursor-pointer text-xs px-2 py-1 rounded transition-colors ${page === currentPage
                  ? 'font-bold text-text-light bg-gray-100'
                  : 'hover:bg-gray-100'
                  }`}
              >
                {page}
              </span>
            ))}

            {/* 다음 페이지 버튼 */}
            <button className="p-1 hover:bg-gray-200 rounded-full transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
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
