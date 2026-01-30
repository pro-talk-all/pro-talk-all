// 시뮬레이션 관련 타입 정의

export interface Simulation {
    id: string;
    type: 'mail' | 'chat' | 'call'; // 시뮬레이션 종료
    category: 'boss' | 'professor'; // 직장 상사 | 교수님
    title: string;
    description: string;
    score?: number; // 완료 시 점수
    isCompleted: boolean;
    isInProgress: boolean;
}

export type SimulationCategory = 'all' | 'boss' | 'professor';
export type SimulationType = 'mail' | 'chat' | 'call';
