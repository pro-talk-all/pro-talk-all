import type { Simulation, SimulationCategory } from '../types/simulation.types';

export type SimulationPlayableCategory = Simulation['category'];

export const SIMULATION_CATEGORY_LABELS: Record<SimulationPlayableCategory, string> = {
    STUDENT: '대학생활',
    NEW_EMPLOYEE: '신입사원',
    COMPANY: '회사생활',
};

export const SIMULATION_CATEGORY_OPTIONS: Array<{ value: SimulationCategory; label: string }> = [
    { value: 'STUDENT', label: SIMULATION_CATEGORY_LABELS.STUDENT },
    { value: 'NEW_EMPLOYEE', label: SIMULATION_CATEGORY_LABELS.NEW_EMPLOYEE },
    { value: 'COMPANY', label: SIMULATION_CATEGORY_LABELS.COMPANY },
];

export const getSimulationCategoryLabel = (category?: string | null): string | null => {
    if (!category) return null;

    return Object.prototype.hasOwnProperty.call(SIMULATION_CATEGORY_LABELS, category)
        ? SIMULATION_CATEGORY_LABELS[category as SimulationPlayableCategory]
        : category;
};

export const toSimulationCategory = (category: string): SimulationPlayableCategory => (
    category.toUpperCase() as SimulationPlayableCategory
);
