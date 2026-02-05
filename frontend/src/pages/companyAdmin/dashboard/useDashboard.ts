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
const mapEmployeeToData = async (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  scoresMap: Map<string, { scores: EvaluationScoreDto[]; count: number }>,
  learningStatisticsMap: Map<string, LearningStatisticsResponseDto>,
  activePolicies: PolicyEntity[]
): Promise<DashboardEmployeeData> => {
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
  if (activePolicies.length > 0) {
    let totalPoliciesMetCount = 0;
    const avgLearningScore = learningStats
      ? (learningStats.scoreComprehension +
          learningStats.scoreAccuracy +
          learningStats.scoreEtiquette +
          learningStats.scoreExpression +
          learningStats.scoreClarity) /
          5
      : 0;

    activePolicies.forEach((policy) => {
      const metDecCount = learningStats ? learningStats.totalVocabCount >= policy.reqDecCount : false;
      const metSimulCount = learningStats ? learningStats.totalSimulCount >= policy.reqSimulCount : false;
      const metMinScore = avgLearningScore >= policy.minScore;

      if (metDecCount && metSimulCount && metMinScore) {
        totalPoliciesMetCount++;
      }
    });
    integratedCompletionRate = (totalPoliciesMetCount / activePolicies.length) * 100;
  }

  let ojtProgressPercentage = 0;
  // This will store the policy that is actually used for calculation
  let policyForCalculation: PolicyEntity | undefined;

  if (progress) { // Only proceed if there's progress data for the employee
    // 1. Try to find the policy in the currently active and effective policies
    policyForCalculation = activePolicies.find(
      (policy) => policy.policyId === progress.policyId
    );

    // 2. If not found among active policies, try to fetch it by ID (historical policy)
    if (!policyForCalculation) {
      try {
        policyForCalculation = await ojtApi.getCompanyOjtPolicyById(progress.policyId);
        // Add a console log here to indicate a historical policy was loaded
        console.log(`DEBUG: Loaded historical policy for ${employee.name} (ID: ${employee.userId}) with policyId: ${progress.policyId}`);
      } catch (err) {
        console.warn(`Failed to fetch historical policy for ${employee.name} (ID: ${employee.userId}) with policyId: ${progress.policyId}:`, err);
        // If historical policy fetching fails, policyForCalculation remains undefined
      }
    }

    // 3. Perform calculation if a policyForCalculation is found
    if (policyForCalculation) {
      let policyOjtProgress = 0;
      let componentsCount = 0;
      let passDeckProgress = 0;
      let simulProgress = 0;
      let scoreProgress = 0;

      // Calculate passDeck progress
      if (policyForCalculation.reqDecCount > 0) {
        passDeckProgress = Math.min((progress.passDeckCount ?? 0) / policyForCalculation.reqDecCount, 1) * 100;
        componentsCount++;
      } else {
        passDeckProgress = 100;
      }

      // Calculate simulation progress
      if (policyForCalculation.reqSimulCount > 0) {
        simulProgress = Math.min((progress.simulCount ?? 0) / policyForCalculation.reqSimulCount, 1) * 100;
        componentsCount++;
      } else {
        simulProgress = 100;
      }

      // Calculate score progress
      if (policyForCalculation.minScore > 0) {
        scoreProgress = Math.min((progress.totalScore ?? 0) / policyForCalculation.minScore, 1) * 100;
        componentsCount++;
      } else {
        scoreProgress = 100;
      }

      if (componentsCount > 0) {
        policyOjtProgress = (passDeckProgress + simulProgress + scoreProgress) / componentsCount;
      } else {
        policyOjtProgress = 100;
      }
      ojtProgressPercentage = policyOjtProgress;
    } else {
      // Log if no policy (active or historical) was found
      console.warn(`No policy (active or historical) found for progress.policyId: ${progress?.policyId} for employee ${employee.name} (ID: ${employee.userId}). OJT progress will be 0%.`);
    }
  } else {
    // Log if no progress data was found for the employee
    console.warn(`No OJT progress data found for employee ${employee.name} (ID: ${employee.userId}). OJT progress will be 0%.`);
  }
  console.log("DEBUG: Final ojtProgressPercentage:", ojtProgressPercentage);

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
    etiquette: avgEtiquette,
    clarity: avgClarity,
    learnedWords: progress?.passDeckCount ?? 0,
    completedSimulations: scoreData?.count ?? progress?.simulCount ?? 0,
    streakDays: learningStats?.streakDays ?? 0,
    integratedCompletionRate: integratedCompletionRate,
    ojtProgressPercentage: ojtProgressPercentage,
    policyId: progress?.policyId, // Populate the new policyId field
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
        const mappedEmployees = await Promise.all(
          employeeList.map(async (emp) =>
            mapEmployeeToData(emp, progressMap, scoresMap, learningStatisticsMap, activePolicies)
          )
        );
        // Sort employees by ojtProgressPercentage in descending order
        mappedEmployees.sort((a, b) => b.ojtProgressPercentage - a.ojtProgressPercentage);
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

      let requiredDecCount = 0;
      let requiredSimulCount = 0;

      // Fetch policy details if employee has a policyId
      if (employee.policyId) {
        try {
          const policy = await ojtApi.getCompanyOjtPolicyById(employee.policyId);
          requiredDecCount = policy.reqDecCount;
          requiredSimulCount = policy.reqSimulCount;
        } catch (policyErr) {
          console.warn(`Failed to fetch policy for employee ${employee.id} (policyId: ${employee.policyId}):`, policyErr);
        }
      }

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
        reqDecCount: requiredDecCount, // New field
        reqSimulCount: requiredSimulCount, // New field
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
