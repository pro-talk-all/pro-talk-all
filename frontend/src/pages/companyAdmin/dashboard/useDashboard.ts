import { useState, useEffect } from 'react';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { companyApi } from '@/features/company/api/companyApi';
import { ojtApi } from '@/features/ojt/api/ojtApi';
import { simulationApi } from '@/features/simulation/api/simulationApi';
import type { EmployeeSummaryDto } from '@/features/company/types/company.types';
import type { OjtProgressDto } from '@/features/ojt/api/ojtApi';
import type { EvaluationScoreDto } from '@/features/simulation/api/simulationApi';
import type { DashboardEmployeeData } from './types';
import type { EmployeeDetailData } from '../EmployeeDetailModal';

// OJT 진행상황과 시뮬레이션 점수를 매핑하여 DashboardEmployeeData로 변환
const mapEmployeeToData = (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  scoresMap: Map<string, { scores: EvaluationScoreDto[]; count: number }>
): DashboardEmployeeData => {
  const progress = progressMap.get(employee.userId);
  const scoreData = scoresMap.get(employee.userId);

  // 평균 점수 계산
  let avgComprehension = 0;
  let avgAccuracy = 0;
  let avgEtiquette = 0;
  let avgExpression = 0;
  let avgClarity = 0;

  if (scoreData && scoreData.scores.length > 0) {
    const scores = scoreData.scores;
    avgComprehension = Math.round(scores.reduce((sum, s) => sum + s.scoreComprehension, 0) / scores.length);
    avgAccuracy = Math.round(scores.reduce((sum, s) => sum + s.scoreAccuracy, 0) / scores.length);
    avgEtiquette = Math.round(scores.reduce((sum, s) => sum + s.scoreEtiquette, 0) / scores.length);
    avgExpression = Math.round(scores.reduce((sum, s) => sum + s.scoreExpression, 0) / scores.length);
    avgClarity = Math.round(scores.reduce((sum, s) => sum + s.scoreClarity, 0) / scores.length);
  }

  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8),
    name: employee.name,
    progress: progress?.totalScore ?? 0,
    comprehension: avgComprehension,
    accuracy: avgAccuracy,
    mannerScore: avgEtiquette,
    expression: avgExpression,
    clarity: avgClarity,
    learnedWords: progress?.passDeckCount ?? 0,
    completedSimulations: scoreData?.count ?? progress?.simulCount ?? 0,
  };
};

export function useDashboard() {
  const userInfo = useAuthStore((state) => state.userInfo);

  const [employees, setEmployees] = useState<DashboardEmployeeData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDetailData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const companyId = userInfo?.company?.companyId;
      if (!companyId) {
        setIsLoading(false);
        setError('기업 정보를 찾을 수 없습니다.');
        return;
      }

      try {
        setIsLoading(true);

        // 1. 직원 목록 조회
        const employeeResponse = await companyApi.getEmployees(companyId);
        const employeeList = employeeResponse.employees;

        // 2. OJT 진행상황 조회
        let progressMap = new Map<string, OjtProgressDto>();
        try {
          const progressResponse = await ojtApi.getCompanyOjtProgressList();
          progressResponse.progressList.forEach((p) => {
            progressMap.set(p.userId, p);
          });
        } catch (err) {
          console.warn('Failed to fetch OJT progress:', err);
        }

        // 3. 각 직원의 시뮬레이션 점수 조회
        const scoresMap = new Map<string, { scores: EvaluationScoreDto[]; count: number }>();
        await Promise.all(
          employeeList.map(async (emp) => {
            try {
              const scoreResponse = await simulationApi.getSimulationScores(emp.userId);
              scoresMap.set(emp.userId, {
                scores: scoreResponse.evaluationDto,
                count: scoreResponse.completeSimulCount,
              });
            } catch (err) {
              console.warn(`Failed to fetch scores for ${emp.userId}:`, err);
            }
          })
        );

        // 4. 데이터 매핑
        const mappedEmployees = employeeList.map((emp) =>
          mapEmployeeToData(emp, progressMap, scoresMap)
        );
        setEmployees(mappedEmployees);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('대시보드 데이터를 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [userInfo?.company?.companyId]);

  const handleEmployeeClick = async (employee: DashboardEmployeeData) => {
    const companyId = userInfo?.company?.companyId;
    if (!companyId) return;

    try {
      const detail = await companyApi.getEmployeeDetail(companyId, employee.id);
      setSelectedEmployee({
        employeeId: employee.employeeId,
        name: detail.name,
        comprehension: employee.comprehension,
        accuracy: employee.accuracy,
        mannerScore: employee.mannerScore, // 시뮬레이션 공적 매너 점수 사용
        expression: employee.expression,
        clarity: employee.clarity,
        learnedWords: employee.learnedWords,
        completedSimulations: employee.completedSimulations,
      });
      setIsModalOpen(true);
    } catch (err) {
      console.error('Failed to fetch employee detail:', err);
    }
  };

  const totalPages = Math.ceil(employees.length / itemsPerPage);
  const paginatedEmployees = employees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return {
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
  };
}
