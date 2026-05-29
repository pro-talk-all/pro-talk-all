export interface Simulation {
    id: string;
    type: 'mail' | 'chat' | 'call';
    category: 'STUDENT' | 'NEW_EMPLOYEE' | 'COMPANY';
    title: string;
    description: string;
    score?: number;
    isCompleted: boolean;
    isInProgress: boolean;
}

export type SimulationCategory = 'all' | 'STUDENT' | 'NEW_EMPLOYEE' | 'COMPANY';
export type SimulationType = 'mail' | 'chat' | 'call';

export interface SimulationResultResponseDto {
    simulAttemptId: string;
    title: string;
    score: number;
    createdAt: string;
}

export interface ScenarioResponseDto {
    scenarioId: string;
    title: string;
    description: string;
    category: string;
    score: number;
}

export interface ScenarioDetailResponseDto {
    scenarioId: string;
    title: string;
    description: string;
    category: string;
    channel: string;
    difficulty: string;
    recipientRole: string;
    recipientEmail: string;
    ccEmail?: string;
    bccEmail?: string;
    attachmentTitle?: string;
    simulQuestion: string;
    correctAnswer: string;
    requirements?: string[];
    instruction?: string[];
}

export interface SimulationRequestDto {
    scenarioId: string;
    userSubject: string;
    userRecipients?: string[];
    userCc?: string[];
    userBcc?: string[];
    recipientRole?: string;
    attachmentTitle?: string;
    simulQuestion?: string;
    inputContent: string;
    studiedAt?: string;
    studyDuration?: number;
}

export interface SimulationResponseDto {
    simulAttemptId: string;
    userSubject: string;
    senderName: string;
    recipient: string;
    recipientEmail: string;
    createdAt: string;
    content: string;
    improvementList: string[];
    score: number;
    userCc?: string;
    userBcc?: string;
    attachmentTitle?: string;
}

export interface EvaluationScoreDto {
    evaluationId: string;
    scoreComprehension: number;
    scoreAccuracy: number;
    scoreEtiquette: number;
    scoreExpression: number;
    scoreClarity: number;
    createdAt: string;
}

export interface SimulationResultDetailResponseDto {
    simulAttemptId: string;
    userSubject: string;
    score: number;
    recipientRole: string;
    senderEmail: string;
    description: string;
    inputContent: string;
    userRecipients?: string;
    userCc?: string;
    userBcc?: string;
    attachmentTitle?: string;
    requirements: string[];
    feedbackReasons: string[];
    evaluationScore?: EvaluationScoreDto;
}

export interface ScenarioRequestParams {
    category?: string;
    channel?: string;
    difficulty?: string;
}

export interface SimulationScoreResponseDto {
    completeSimulCount: number;
    evaluationDto: EvaluationScoreDto[];
}
