import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

// ============================================
// 타입 정의
// ============================================

/** 회원가입 승인 대기 직원 */
interface PendingEmployee {
  employeeId: string;
  name: string;
  joinDate: string;
}

/** 등록된 임직원 */
interface Employee {
  employeeId: string;
  name: string;
  progress: number;
  isCompleted: boolean;
}

// ============================================
// 더미 데이터
// ============================================

const mockPendingEmployees: PendingEmployee[] = [
  // 승인 대기 중인 직원이 없는 상태로 시작 (이미지 참고)
];

const mockEmployees: Employee[] = [
  { employeeId: '123456', name: '김싸피', progress: 78, isCompleted: true },
  { employeeId: '123457', name: '이싸피', progress: 78, isCompleted: true },
  { employeeId: '123458', name: '박싸피', progress: 78, isCompleted: true },
  { employeeId: '123459', name: '최싸피', progress: 78, isCompleted: false },
  { employeeId: '123460', name: '정싸피', progress: 78, isCompleted: false },
];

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
      onClick={() => onSelect(employee.employeeId)}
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
}

function EmployeeRow({ employee }: EmployeeRowProps) {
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
        <button className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium rounded transition-colors">
          삭제
        </button>
      </div>
    </div>
  );
}

// ============================================
// 메인 컴포넌트
// ============================================

export function EmployeeManagement() {
  // 검색어 상태
  const [searchTerm, setSearchTerm] = useState('');

  // 선택된 승인 대기 직원 ID
  const [selectedPendingId, setSelectedPendingId] = useState<string | null>(null);

  // 페이지네이션 상태
  const currentPage = 3;
  const totalPages = 5;

  // 검색 필터링된 직원 목록
  const filteredEmployees = mockEmployees.filter(
    (emp) =>
      emp.name.includes(searchTerm) || emp.employeeId.includes(searchTerm)
  );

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
            {mockPendingEmployees.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {mockPendingEmployees.map((emp) => (
                  <PendingRow
                    key={emp.employeeId}
                    employee={emp}
                    isSelected={selectedPendingId === emp.employeeId}
                    onSelect={setSelectedPendingId}
                  />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                {/* 승인 대기 중인 직원이 없습니다 */}
              </div>
            )}
          </div>

          {/* 승인/거부 버튼 */}
          <div className="absolute bottom-6 right-6 flex space-x-2">
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded transition-colors">
              승인
            </button>
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded transition-colors">
              거부
            </button>
          </div>
        </div>
      </section>

      {/* ===== 임직원 목록 섹션 ===== */}
      <section>
        {/* 섹션 헤더 + 검색 */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
          <h2 className="text-lg font-bold text-text-light">임직원 목록</h2>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder=""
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
          {filteredEmployees.map((employee) => (
            <EmployeeRow key={employee.employeeId} employee={employee} />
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
  );
}
