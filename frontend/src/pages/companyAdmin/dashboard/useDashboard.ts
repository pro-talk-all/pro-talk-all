import { useState, useEffect } from 'react';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { companyApi } from '@/features/company/api/companyApi';
import { ojtApi } from '@/features/ojt/api/ojtApi';
import { simulationApi } from '@/features/simulation/api/simulationApi';
import type { EmployeeSummaryDto } from '@/features/company/types/company.types';
import type { OjtProgressDto } from '@/features/ojt/api/ojtApi';
import type { EvaluationScoreDto } from '@/features/simulation/api/simulationApi';
import { learningStatisticsApi } from '@/features/learningRecord/api/learningStatisticsApi';
import type { LearningStatisticsResponseDto } from '@/features/learningRecord/api/learningStatisticsApi';
import { policyApi } from '@/features/companySetting/api/policyApi';
import type { PolicyEntity } from '@/features/companySetting/api/policyApi';
import type { DashboardEmployeeData } from './types';
import type { EmployeeDetailData } from '../EmployeeDetailModal';

// OJT 진행상황과 시뮬레이션 점수를 매핑하여 DashboardEmployeeData로 변환
const mapEmployeeToData = (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  scoresMap: Map<string, { scores: EvaluationScoreDto[]; count: number }>,
  learningStatisticsMap: Map<string, LearningStatisticsResponseDto>,
  activePolicies: PolicyEntity[]
): DashboardEmployeeData => {
  const progress = progressMap.get(employee.userId);
  const scoreData = scoresMap.get(employee.userId);
  const learningStats = learningStatisticsMap.get(employee.userId);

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

  let integratedCompletionRate = 0;
  let ojtProgressPercentage = 0;

  if (activePolicies.length > 0) {
    let totalPolicyOjtProgress = 0;
    let policiesConsideredForOjtProgress = 0;

    activePolicies.forEach((policy) => {
      let policyOjtProgress = 0;
      let componentsCount = 0;
      let passDeckProgress = 0;
      let simulProgress = 0;

      // Calculate passDeck progress
      if (policy.reqDecCount > 0) {
        passDeckProgress = Math.min((progress?.passDeckCount ?? 0) / policy.reqDecCount, 1) * 100;
        componentsCount++;
      } else {
        // If no requirement, consider it 100% complete for this component
        passDeckProgress = 100;
      }

      // Calculate simulation progress
      if (policy.reqSimulCount > 0) {
        simulProgress = Math.min((progress?.simulCount ?? 0) / policy.reqSimulCount, 1) * 100;
        componentsCount++;
      } else {
        // If no requirement, consider it 100% complete for this component
        simulProgress = 100;
      }

      if (componentsCount > 0) {
        policyOjtProgress = (passDeckProgress + simulProgress) / componentsCount;
      } else {
        // If both reqDecCount and reqSimulCount are 0, and employee has 0 for both, consider 100%
        // Otherwise, if requirements are 0 but employee has progress, still 100%
        policyOjtProgress = 100;
      }
      
      totalPolicyOjtProgress += policyOjtProgress;
      policiesConsideredForOjtProgress++;


      // Existing integratedCompletionRate calculation
      const avgLearningScore = learningStats
        ? (learningStats.scoreComprehension +
          learningStats.scoreAccuracy +
          learningStats.scoreEtiquette +
          learningStats.scoreExpression +
          learningStats.scoreClarity) /
        5
        : 0;

      let policiesMetCount = 0;
      const metDecCount = learningStats ? learningStats.totalVocabCount >= policy.reqDecCount : false;
      const metSimulCount = learningStats ? learningStats.totalSimulCount >= policy.reqSimulCount : false;
      const metMinScore = avgLearningScore >= policy.minScore;

      if (metDecCount && metSimulCount && metMinScore) {
        policiesMetCount++;
      }
      integratedCompletionRate = (policiesMetCount / activePolicies.length) * 100;
    });

    if (policiesConsideredForOjtProgress > 0) {
      ojtProgressPercentage = totalPolicyOjtProgress / policiesConsideredForOjtProgress;
    }
  }

  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8),
    name: employee.name,
    progress: progress?.totalScore ?? 0,
    comprehension: avgComprehension,
    accuracy: avgAccuracy,
    mannerScore: learningStats
      ? Math.round(
          (learningStats.scoreComprehension +
            learningStats.scoreAccuracy +
            learningStats.scoreEtiquette +
            learningStats.scoreExpression +
            learningStats.scoreClarity) /
            5
        )
      : 0,
    expression: avgExpression,
    clarity: avgClarity,
    learnedWords: progress?.passDeckCount ?? 0,
    completedSimulations: scoreData?.count ?? progress?.simulCount ?? 0,
    streakDays: learningStats?.streakDays ?? 0,
    integratedCompletionRate: integratedCompletionRate,
    ojtProgressPercentage: ojtProgressPercentage,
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
        let employeeList: EmployeeSummaryDto[] = [];
        try {
          const employeeResponse = await companyApi.getEmployees(companyId);
          employeeList = employeeResponse.employees;
        } catch (err) {
          console.warn('Failed to fetch employee list:', err);
          // 직원이 없는 경우 에러 처리 대신 빈 배열로 진행
        }


        // 2. OJT 정책 목록 조회 및 활성 정책 필터링
        let activePolicies: PolicyEntity[] = [];
        try {
          const policyListResponse = await policyApi.getPolicies();
          const today = new Date();
          activePolicies = policyListResponse.policies.filter((policy) => {
            const effectiveFrom = new Date(policy.effectiveFrom);
            const effectiveTo = new Date(policy.effectiveTo);
            effectiveFrom.setHours(0, 0, 0, 0);
            effectiveTo.setHours(23, 59, 59, 999);
            today.setHours(0, 0, 0, 0); // Ensure today is also normalized

            const active = policy.active;
            const isEffectiveFrom = effectiveFrom <= today;
            const isEffectiveTo = effectiveTo >= today;


            return (
              active &&
              isEffectiveFrom &&
              isEffectiveTo
            );
          });
        } catch (err) {
          console.warn('Failed to fetch policies:', err);
          // 정책을 가져오지 못하더라도 전체 대시보드 로딩을 실패로 처리하지 않고 빈 배열로 진행
        }
        // 3. OJT 진행상황 조회
        let progressMap = new Map<string, OjtProgressDto>();
        try {
          const progressResponse = await ojtApi.getCompanyOjtProgressList();
          progressResponse.progressList.forEach((p) => {
            progressMap.set(p.userId, p);
          });
        } catch (err) {
          console.warn('Failed to fetch OJT progress:', err);
        }

        // 4. 각 직원의 시뮬레이션 점수 및 학습 통계 조회
        const scoresMap = new Map<string, { scores: EvaluationScoreDto[]; count: number }>();
        const learningStatisticsMap = new Map<string, LearningStatisticsResponseDto>();

        await Promise.all(
          employeeList.map(async (emp) => {
            try {
              const scoreResponse
                = await simulationApi.getSimulationScores(emp.userId);
              scoresMap.set(emp.userId, {
                scores: scoreResponse.evaluationDto,
                count: scoreResponse.completeSimulCount,
              });
            } catch (err) {
              console.warn(`Failed to fetch simulation scores for ${emp.userId}:`, err);
              scoresMap.set(emp.userId, {
                scores: [],
                count: 0,
              });
            }

            try {
              const learningStatsResponse = await learningStatisticsApi.getLearningStatistics(emp.userId);
              learningStatisticsMap.set(emp.userId, learningStatsResponse);
            } catch (err) {
              console.warn(`Failed to fetch learning statistics for ${emp.userId}:`, err);
              // 학습 통계를 가져오지 못하더라도 전체 대시보드 로딩을 실패로 처리하지 않고
              // 기본값으로 진행 (LearningStatisticsResponseDto의 모든 필드를 0 또는 빈 배열로 초기화)
              learningStatisticsMap.set(emp.userId, {
                scoreComprehension: 0,
                scoreAccuracy: 0,
                scoreEtiquette: 0,
                scoreExpression: 0,
                scoreClarity: 0,
                totalVocabCount: 0,
                totalSimulCount: 0,
                streakDays: 0,
                studiedLogs: [],
              });
            }
          })
        );

        // 5. 데이터 매핑
        const mappedEmployees = employeeList.map((emp) =>
          mapEmployeeToData(emp, progressMap, scoresMap, learningStatisticsMap, activePolicies)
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
