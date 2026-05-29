import type { SimulationResponseDto } from '../types/simulation.types';
import {
    getRouteStateNumber,
    getRouteStateRecord,
    getRouteStateString,
} from '@/shared/lib/route-state';

export const SIMULATION_MAIL_THEMES = ['default', 'naver', 'gmail', 'outlook'] as const;

export type SimulationMailTheme = typeof SIMULATION_MAIL_THEMES[number];

export const isSimulationMailTheme = (value: string): value is SimulationMailTheme =>
    SIMULATION_MAIL_THEMES.includes(value as SimulationMailTheme);

export const getSimulationCategoryRouteState = (state: unknown) =>
    getRouteStateString(state, 'category');

const isStringArray = (value: unknown): value is string[] =>
    Array.isArray(value) && value.every((item) => typeof item === 'string');

export const getSimulationResultRouteState = (
    state: unknown
): SimulationResponseDto | undefined => {
    const result = getRouteStateRecord(state, 'result');
    if (!result) return undefined;

    const simulAttemptId = getRouteStateString(result, 'simulAttemptId');
    const userSubject = getRouteStateString(result, 'userSubject');
    const senderName = getRouteStateString(result, 'senderName');
    const recipient = getRouteStateString(result, 'recipient');
    const recipientEmail = getRouteStateString(result, 'recipientEmail');
    const createdAt = getRouteStateString(result, 'createdAt');
    const content = getRouteStateString(result, 'content');
    const score = getRouteStateNumber(result, 'score');

    if (
        !simulAttemptId ||
        !userSubject ||
        !senderName ||
        !recipient ||
        !recipientEmail ||
        !createdAt ||
        !content ||
        score === undefined ||
        !isStringArray(result.improvementList)
    ) {
        return undefined;
    }

    return {
        simulAttemptId,
        userSubject,
        senderName,
        recipient,
        recipientEmail,
        createdAt,
        content,
        score,
        improvementList: result.improvementList,
        userCc: getRouteStateString(result, 'userCc'),
        userBcc: getRouteStateString(result, 'userBcc'),
        attachmentTitle: getRouteStateString(result, 'attachmentTitle'),
    };
};

export const getSimulationMailThemeFromValue = (
    value: string,
    fallback: SimulationMailTheme
) => (
    isSimulationMailTheme(value) ? value : fallback
);
