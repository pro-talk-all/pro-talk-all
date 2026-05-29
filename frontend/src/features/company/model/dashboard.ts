import type { PolicyEntity } from '@/features/companySetting';
import type { LearningStatisticsResponseDto } from '@/features/learningRecord';
import { calculateOjtProgressPercent, type OjtProgressDto } from '@/features/ojt';
import type { EvaluationScoreDto } from '@/features/simulation';
import type { EmployeeDetailData } from './employeeDetail';
import type { EmployeeDetailResponseDto, EmployeeSummaryDto } from '../types/company.types';

export const DASHBOARD_ITEMS_PER_PAGE = 5;

export interface DashboardSimulationScores {
  scores: EvaluationScoreDto[];
  count: number;
}

export interface DashboardEmployeeData {
  id: string;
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
  policyId?: string;
  ojtProgressPercentage: number;
  integratedCompletionRate: number;
  streakDays: number;
}

export interface DashboardSummaryStats {
  avgMannerScore: string;
  avgIntegratedCompletionRate: string;
  totalAttempts: number;
  participationRate: number;
}

interface DashboardEmployeeRequirements {
  reqDecCount: number;
  reqSimulCount: number;
}

export const mapEmployeeToDashboardData = (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  scoresMap: Map<string, DashboardSimulationScores>,
  learningStatisticsMap: Map<string, LearningStatisticsResponseDto>,
  allPoliciesMap: Map<string, PolicyEntity>,
  activePolicies: PolicyEntity[]
): DashboardEmployeeData => {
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

  const policyForCalculation = progress?.policyId ? allPoliciesMap.get(progress.policyId) : undefined;
  const ojtProgressPercentage = progress && policyForCalculation
    ? calculateOjtProgressPercent(progress, policyForCalculation)
    : 0;

  return {
    id: employee.userId,
    employeeId: employee.userId,
    name: employee.name,
    progress: progress?.totalScore ?? 0,
    comprehension: learningStats?.scoreComprehension ?? 0,
    accuracy: learningStats?.scoreAccuracy ?? 0,
    mannerScore: learningStats?.scoreEtiquette ?? 0,
    expression: learningStats?.scoreExpression ?? 0,
    clarity: learningStats?.scoreClarity ?? 0,
    learnedWords: progress?.passDeckCount ?? 0,
    completedSimulations: scoreData?.count ?? progress?.simulCount ?? 0,
    streakDays: learningStats?.streakDays ?? 0,
    integratedCompletionRate,
    ojtProgressPercentage,
    policyId: progress?.policyId,
  };
};

export const buildCompanyDashboardEmployees = (
  employees: EmployeeSummaryDto[],
  policies: PolicyEntity[],
  progressList: OjtProgressDto[],
  scoresMap: Map<string, DashboardSimulationScores>,
  learningStatisticsMap: Map<string, LearningStatisticsResponseDto>
) => {
  const allPoliciesMap = new Map<string, PolicyEntity>();
  policies.forEach((policy) => allPoliciesMap.set(policy.policyId, policy));

  const progressMap = new Map<string, OjtProgressDto>();
  progressList.forEach((progress) => progressMap.set(progress.userId, progress));

  const activePolicies = policies.filter((policy) => policy.active);

  return employees
    .map((employee) =>
      mapEmployeeToDashboardData(
        employee,
        progressMap,
        scoresMap,
        learningStatisticsMap,
        allPoliciesMap,
        activePolicies
      )
    )
    .sort((left, right) => right.ojtProgressPercentage - left.ojtProgressPercentage);
};

export const buildDashboardEmployeeDetail = (
  employee: DashboardEmployeeData,
  detail: EmployeeDetailResponseDto,
  requirements: DashboardEmployeeRequirements
): EmployeeDetailData => ({
  employeeId: employee.employeeId,
  name: detail.name,
  comprehension: employee.comprehension,
  accuracy: employee.accuracy,
  mannerScore: employee.mannerScore,
  expression: employee.expression,
  clarity: employee.clarity,
  learnedWords: employee.learnedWords,
  completedSimulations: employee.completedSimulations,
  reqDecCount: requirements.reqDecCount,
  reqSimulCount: requirements.reqSimulCount,
});

export const calculateDashboardSummaryStats = (
  employees: DashboardEmployeeData[]
): DashboardSummaryStats => {
  const totalEmployees = employees.length;
  const totalAttempts = employees.reduce(
    (sum, employee) => sum + employee.completedSimulations,
    0
  );

  if (totalEmployees === 0) {
    return {
      avgMannerScore: '0.0',
      avgIntegratedCompletionRate: '0.0',
      totalAttempts,
      participationRate: 0,
    };
  }

  const mannerScoreSum = employees.reduce(
    (sum, employee) => sum + (employee.completedSimulations === 0 ? 36 : employee.mannerScore),
    0
  );
  const integratedCompletionRateSum = employees.reduce(
    (sum, employee) => sum + employee.integratedCompletionRate,
    0
  );
  const participatedEmployeeCount = employees.filter(
    (employee) => employee.completedSimulations > 0
  ).length;

  return {
    avgMannerScore: (mannerScoreSum / totalEmployees).toFixed(1),
    avgIntegratedCompletionRate: (integratedCompletionRateSum / totalEmployees).toFixed(1),
    totalAttempts,
    participationRate: Math.round((participatedEmployeeCount / totalEmployees) * 100),
  };
};
