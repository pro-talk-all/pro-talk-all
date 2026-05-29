import type { PolicyEntity } from '@/features/companySetting';
import {
  calculateOjtProgressPercent,
  isOjtProgressComplete,
  type OjtProgressDto,
} from '@/features/ojt';
import type { EmployeeSummaryDto } from '../types/company.types';

export interface CompanyEmployeeManagementItem {
  id: string;
  employeeId: string;
  name: string;
  rank: string | null;
  ojtProgressPercentage: number;
  isCompleted: boolean;
  meetsRequirement: boolean;
  policyId: string | null;
}

export type PendingEmployeeConfirmation = {
  type: 'delete' | 'certify';
  employee: CompanyEmployeeManagementItem;
} | null;

export const EMPLOYEE_MANAGEMENT_ITEMS_PER_PAGE = 7;

export const mapEmployeeToManagementItem = (
  employee: EmployeeSummaryDto,
  progressMap: Map<string, OjtProgressDto>,
  allPoliciesMap: Map<string, PolicyEntity>
): CompanyEmployeeManagementItem => {
  const progress = progressMap.get(employee.userId);
  const policy = progress?.policyId ? allPoliciesMap.get(progress.policyId) : undefined;
  const ojtProgressPercentage = progress && policy
    ? calculateOjtProgressPercent(progress, policy)
    : 0;

  return {
    id: employee.userId,
    employeeId: employee.userId.slice(0, 8),
    name: employee.name,
    rank: employee.rank,
    ojtProgressPercentage,
    isCompleted: progress?.completedAt != null,
    meetsRequirement: isOjtProgressComplete(ojtProgressPercentage),
    policyId: progress?.policyId ?? null,
  };
};

export const buildEmployeeManagementItems = (
  employees: EmployeeSummaryDto[],
  policies: PolicyEntity[],
  progressList: OjtProgressDto[]
) => {
  const allPoliciesMap = new Map<string, PolicyEntity>();
  policies.forEach((policy) => allPoliciesMap.set(policy.policyId, policy));

  const progressMap = new Map<string, OjtProgressDto>();
  progressList.forEach((progress) => progressMap.set(progress.userId, progress));

  return employees
    .map((employee) => mapEmployeeToManagementItem(employee, progressMap, allPoliciesMap))
    .sort((left, right) => right.ojtProgressPercentage - left.ojtProgressPercentage);
};

export const filterEmployeeManagementItems = (
  employees: CompanyEmployeeManagementItem[],
  searchTerm: string
) => employees.filter(
  (employee) => employee.name.includes(searchTerm) || employee.employeeId.includes(searchTerm)
);

export const markEmployeeCompleted = (
  employees: CompanyEmployeeManagementItem[],
  employeeId: string
) => employees.map((employee) => (
  employee.id === employeeId ? { ...employee, isCompleted: true } : employee
));

export const getIsEmployeeConfirmProcessing = (
  pendingConfirmation: PendingEmployeeConfirmation,
  deletingId: string | null,
  certifyingId: string | null
) => {
  if (pendingConfirmation?.type === 'delete') {
    return deletingId === pendingConfirmation.employee.id;
  }

  if (pendingConfirmation?.type === 'certify') {
    return certifyingId === pendingConfirmation.employee.id;
  }

  return false;
};
