// 시뮬레이션 관련 타입 정의

export interface Simulation {
    id: string;
    category: 'boss' | 'professor'; // 직장 상사 | 교수님
    title: string;
    description: string;
    score?: number; // 완료 시 점수
    isCompleted: boolean;
    isInProgress: boolean;
}

export type SimulationCategory = 'all' | 'boss' | 'professor';
