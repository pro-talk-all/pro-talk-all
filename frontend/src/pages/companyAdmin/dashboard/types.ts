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
