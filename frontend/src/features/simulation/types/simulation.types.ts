// 시뮬레이션 관련 타입 정의

export interface Simulation {
    id: string;
    type: 'mail' | 'chat' | 'call'; // 시뮬레이션 종료
    category: 'STUDENT' | 'NEW_EMPLOYEE' | 'COMPANY'; // 학생 | 신입사원 | 현직자
    title: string;
    description: string;
    score?: number; // 완료 시 점수
    isCompleted: boolean;
    isInProgress: boolean;
}

export type SimulationCategory = 'all' | 'STUDENT' | 'NEW_EMPLOYEE' | 'COMPANY';
export type SimulationType = 'mail' | 'chat' | 'call';
