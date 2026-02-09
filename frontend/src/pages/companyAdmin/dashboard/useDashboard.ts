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

// OJT 진행상황을 DashboardEmployeeData로 변환
const mapEmployeeToData = async (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  scoresMap: Map<string, { scores: EvaluationScoreDto[]; count: number }>,
  learningStatisticsMap: Map<string, LearningStatisticsResponseDto>,
  allPoliciesMap: Map<string, PolicyEntity>, // Changed from activePolicies
  activePolicies: PolicyEntity[] // Keep this for integratedCompletionRate calculation
): Promise<DashboardEmployeeData> => {
  const progress = progressMap.get(employee.userId);
  const scoreData = scoresMap.get(employee.userId);
  const learningStats = learningStatisticsMap.get(employee.userId);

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

  if (progress && progress.policyId) { // Only proceed if there's progress data and a policyId for the employee
    // Find the policy in the pre-fetched allPoliciesMap
    policyForCalculation = allPoliciesMap.get(progress.policyId);

    if (policyForCalculation) {
      // 3. Perform calculation if a policyForCalculation is found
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
      // Log if no policy (active or historical) was found in allPoliciesMap
      console.warn(`No policy found in allPoliciesMap for progress.policyId: ${progress.policyId} for employee ${employee.name} (ID: ${employee.userId}). OJT progress will be 0%.`);
    }
  } else {
    // Log if no progress data or policyId was found for the employee
    console.warn(`No OJT progress data or policyId found for employee ${employee.name} (ID: ${employee.userId}). OJT progress will be 0%.`);
  }
  console.log("DEBUG: Final ojtProgressPercentage:", ojtProgressPercentage);

  return {
    id: employee.userId,
    employeeId: employee.userId,
    name: employee.name,
    progress: progress?.totalScore ?? 0,
    comprehension: learningStats?.scoreComprehension ?? 0, // Use learningStats directly
    accuracy: learningStats?.scoreAccuracy ?? 0,     // Use learningStats directly
    mannerScore: learningStats?.scoreEtiquette ?? 0, // Use learningStats directly for etiquette/manner
    expression: learningStats?.scoreExpression ?? 0, // Use learningStats directly
    clarity: learningStats?.scoreClarity ?? 0,       // Use learningStats directly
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
        setError('기업 ?�보�?찾을 ???�습?�다.');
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
          // 직원???�는 경우 ?�러 처리 ?�??�?배열�?진행
        }


        // 2. OJT 정책 목록 조회 및 활성 정책 필터링
        let allPoliciesMap = new Map<string, PolicyEntity>();
        let activePolicies: PolicyEntity[] = [];
        try {
          const policyListResponse = await policyApi.getPolicies();
          policyListResponse.policies.forEach((p) => {
            allPoliciesMap.set(p.policyId, p);
          });

          // Filter for policies where active is true (set by backend's dynamic logic)
          activePolicies = policyListResponse.policies.filter((policy) => policy.active);
        } catch (err) {
          console.warn('Failed to fetch policies:', err);
        }
        // 3. OJT 진행?�황 조회
        let progressMap = new Map<string, OjtProgressDto>();
        try {
          const progressResponse = await ojtApi.getCompanyOjtProgressList();
          progressResponse.progressList.forEach((p) => {
            progressMap.set(p.userId, p);
          });
        } catch (err) {
          console.warn('Failed to fetch OJT progress:', err);
        }

        // 4. �?직원???��??�이???�수 �??�습 ?�계 조회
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

            console.log(`Debug useDashboard: emp.userId for learningStatisticsApi = ${emp.userId}, type = ${typeof emp.userId}`);
            try {
              const learningStatsResponse = await learningStatisticsApi.getLearningStatistics(emp.userId);
              learningStatisticsMap.set(emp.userId, learningStatsResponse);
            } catch (err) {
              console.warn(`Failed to fetch learning statistics for ${emp.userId}:`, err);
              // ?�습 ?�계�?가?�오지 못하?�라???�체 ?�?�보??로딩???�패�?처리?��? ?�고
              // 기본값으�?진행 (LearningStatisticsResponseDto??모든 ?�드�?0 ?�는 �?배열�?초기??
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

        // 5. ?�이??매핑
        const mappedEmployees = await Promise.all(
          employeeList.map(async (emp) =>
            mapEmployeeToData(emp, progressMap, scoresMap, learningStatisticsMap, allPoliciesMap, activePolicies)
          )
        );
        // Sort employees by ojtProgressPercentage in descending order
        mappedEmployees.sort((a, b) => b.ojtProgressPercentage - a.ojtProgressPercentage);
        setEmployees(mappedEmployees);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('?�?�보???�이?��? 불러?�는???�패?�습?�다.');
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
        mannerScore: employee.mannerScore, // ?��??�이??공적 매너 ?�수 ?�용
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

