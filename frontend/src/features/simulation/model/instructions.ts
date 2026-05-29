export interface SimulationRecipientSuggestion {
    email: string;
    name: string;
}

export interface SimulationInstructionHints {
    recipientSuggestions: SimulationRecipientSuggestion[];
    attachmentSuggestions: string[];
}

const RECIPIENT_SUGGESTION_PATTERN = /\d+\.\s+([가-힣\w]+)\s+\([\w\s]+\/\s+([\w.@]+)\)/g;
const ATTACHMENT_PATTERN = /- 첨부파일:\s*(.+)/;
const EMPTY_ATTACHMENT_VALUES = new Set(['(없음)', '없음']);

const joinInstructions = (instructions?: string[] | null) => (
    instructions?.join('\n') ?? ''
);

export const parseCommaSeparatedList = (value?: string | null): string[] => (
    value?.split(',').map((item) => item.trim()).filter(Boolean) ?? []
);

export const parseSimulationRecipientSuggestions = (
    instructions?: string[] | null
): SimulationRecipientSuggestion[] => {
    const fullText = joinInstructions(instructions);
    const suggestions: SimulationRecipientSuggestion[] = [];

    for (const match of fullText.matchAll(RECIPIENT_SUGGESTION_PATTERN)) {
        const [, name, email] = match;

        if (name && email) {
            suggestions.push({ name, email });
        }
    }

    return suggestions;
};

export const parseSimulationAttachmentSuggestions = (
    instructions?: string[] | null
): string[] => {
    const fullText = joinInstructions(instructions);
    const attachmentMatch = fullText.match(ATTACHMENT_PATTERN);
    const fileString = attachmentMatch?.[1]?.trim();

    if (!fileString || EMPTY_ATTACHMENT_VALUES.has(fileString)) {
        return [];
    }

    return parseCommaSeparatedList(fileString);
};

export const parseSimulationInstructionHints = (
    instructions?: string[] | null
): SimulationInstructionHints => ({
    recipientSuggestions: parseSimulationRecipientSuggestions(instructions),
    attachmentSuggestions: parseSimulationAttachmentSuggestions(instructions),
});
