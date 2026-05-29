import { useEffect, useState } from 'react';
import { companyApi } from '../api/companyApi';
import {
  buildCompanyDashboardEmployees,
  type DashboardEmployeeData,
  type DashboardSimulationScores,
} from '../model/dashboard';
import type { EmployeeSummaryDto } from '../types/company.types';
import { policyApi } from '@/features/companySetting';
import { learningStatisticsApi, type LearningStatisticsResponseDto } from '@/features/learningRecord';
import { ojtApi } from '@/features/ojt';
import { simulationApi } from '@/features/simulation';

const EMPTY_LEARNING_STATISTICS: LearningStatisticsResponseDto = {
  scoreComprehension: 0,
  scoreAccuracy: 0,
  scoreEtiquette: 0,
  scoreExpression: 0,
  scoreClarity: 0,
  totalVocabCount: 0,
  totalSimulCount: 0,
  streakDays: 0,
  studiedLogs: [],
};

const fetchEmployeeLearningSnapshots = async (employees: EmployeeSummaryDto[]) => {
  const scoresMap = new Map<string, DashboardSimulationScores>();
  const learningStatisticsMap = new Map<string, LearningStatisticsResponseDto>();

  await Promise.all(
    employees.map(async (employee) => {
      const scoreResponse = await simulationApi
        .getSimulationScores(employee.userId)
        .catch(() => ({ evaluationDto: [], completeSimulCount: 0 }));
      scoresMap.set(employee.userId, {
        scores: scoreResponse.evaluationDto,
        count: scoreResponse.completeSimulCount,
      });

      const learningStatsResponse = await learningStatisticsApi
        .getLearningStatistics(employee.userId)
        .catch(() => EMPTY_LEARNING_STATISTICS);
      learningStatisticsMap.set(employee.userId, learningStatsResponse);
    })
  );

  return { scoresMap, learningStatisticsMap };
};

export function useCompanyDashboardData(companyId?: string) {
  const [employees, setEmployees] = useState<DashboardEmployeeData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!companyId) {
        setIsLoading(false);
        setError('기업 정보를 찾을 수 없습니다.');
        return;
      }

      try {
        setIsLoading(true);

        const [employeeResponse, policyResponse, progressResponse] = await Promise.all([
          companyApi.getEmployees(companyId).catch(() => ({ employees: [] })),
          policyApi.getPolicies().catch(() => ({ policies: [] })),
          ojtApi.getCompanyOjtProgressList().catch(() => ({ progressList: [] })),
        ]);
        const { scoresMap, learningStatisticsMap } = await fetchEmployeeLearningSnapshots(
          employeeResponse.employees
        );

        setEmployees(buildCompanyDashboardEmployees(
          employeeResponse.employees,
          policyResponse.policies,
          progressResponse.progressList,
          scoresMap,
          learningStatisticsMap
        ));
        setError(null);
      } catch {
        setError('대시보드 데이터를 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [companyId]);

  return {
    employees,
    isLoading,
    error,
  };
}
